import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/user";
import { verifyPassword } from "@/lib/auth";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        // Normalize and validate email
        const email = credentials.email.trim().toLowerCase();

        try {
          await connectDB();

          const userDoc = await User.findOne({ email }).lean();

          if (!userDoc) {
            // console.warn(`[NextAuth] No user found for ${email}`);
            throw new Error("Invalid email or password");
          }

          if (!userDoc.isVerified) {
            throw new Error("Please verify your email before logging in");
          }

          const isValid = await verifyPassword(credentials.password, userDoc.password);

          if (!isValid) {
            // console.warn(`[NextAuth] Invalid password attempt for ${email}`);
            throw new Error("Invalid email or password");
          }

          //  Return a sanitized user object (NextAuth encodes this in JWT)
          return {
            id: userDoc._id.toString(),
            email: userDoc.email,
            name: userDoc.name || "User",
            role: userDoc.role || "user",
          };
        } catch (error: any) {
          // console.error("[NextAuth] authorize() error:", error.message);
          throw new Error("Unable to sign in. Please try again later.");
        }
      },
    }),
  ],

  callbacks: {
    /**
     * Add custom fields to JWT
     */
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },

    /**
     * Attach token data to session
     */
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },

  /**
   * Redirect routes
   */
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },

  /**
   * Security & Session configuration
   */
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 1 hour session lifespan
    updateAge: 60 * 60, // Refresh token every 15 minutes
  },

  jwt: {
    maxAge: 60 * 60, // Match session maxAge
  },

  /**
   * Security secret
   */
  secret: process.env.NEXTAUTH_SECRET,

  /**
   * Enable debug logging in dev only
   */
  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
