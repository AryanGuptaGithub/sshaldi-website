import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthSessionProvider } from "@/components/auth/session-provider"
import { Header } from "@/components/header"
import { PromoBar } from "@/components/promo-bar"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"
import Footer from "@/components/footer"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// Determine the base URL based on environment
const getBaseUrl = () => {
  // Use environment variable if set, otherwise use production URL
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL
  }

  // In production, always use your domain
  if (process.env.NODE_ENV === 'production') {
    return 'https://sshaldi.com'
  }

  // In development, use localhost with custom port if set
  return `http://localhost:${process.env.PORT || 3004}`
}

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: "Shuddha Soneri Haldi - Premium Turmeric",
  description:
    "Discover premium turmeric products from Shuddha Soneri Haldi. Authentic, farm-fresh turmeric for your wellness.",
  keywords: "turmeric, haldi, wellness, natural, immunity, spices, indian spices, curcumin",
  authors: [
    { name: "sshaldi", url: "https://sshaldi.com/shop/sshaldi" },

  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sshaldi.com",
    siteName: "sshaldi",
    title: "Shuddha Soneri Haldi - Premium Turmeric Products",
    description: "Discover premium turmeric products from Shuddha Soneri Haldi.",
    images: [
      {
        url: "https://sshaldi.com/companylogo.jpg",
        width: 1200,
        height: 630,
        alt: "sshaldi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shuddha Soneri Haldi - Premium Turmeric Products",
    description: "Discover premium turmeric solutions from Shuddha Soneri Haldi.",
    images: ["https://sshaldi.com/companylogo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://sshaldi.com",
  },
  generator: 'Varun Singh - github.com/VarunSingh19',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_geist.className} ${_geistMono.className}`}>
      <head>

        {/* Google Tag Manager - Only load if tracking is enabled */}
        {process.env.NEXT_PUBLIC_ENABLE_TRACKING !== 'false' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-KTP32WN');`,
            }}
          />
        )}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://sshaldi.com" />

        {/* Favicon / site logo (served from public/companylogo.jpg) */}
        <link rel="icon" href="/companylogo.jpg" />
        {/* Preload to help LCP */}
        <link rel="preload" as="image" href="/companylogo.jpg" />

        {/* Google tag (gtag.js) - Only load if tracking is enabled */}
        {process.env.NEXT_PUBLIC_ENABLE_TRACKING !== 'false' && (
          <>
            <script
              async
              src="https://www.googletagmanager.com/gtag/js?id=AW-602275335"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'AW-602275335');
                `,
              }}
            />
          </>
        )}

        {/* Facebook Pixel Code - Only load if tracking is enabled */}
        {process.env.NEXT_PUBLIC_ENABLE_TRACKING !== 'false' && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window,document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '997663834042843');
                  fbq('track', 'PageView');
                `,
              }}
            />
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: 'none' }}
                src="https://www.facebook.com/tr?id=997663834042843&ev=PageView&noscript=1"
              />
            </noscript>
          </>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Shuddha Soneri Haldi",
              url: "https://sshaldi.com",
              logo: "https://sshaldi.com/companylogo.jpg",
              description: "Premium turmeric products from Shuddha Soneri Haldi",
              sameAs: [
                "https://www.facebook.com/sshaldi",
                "https://www.instagram.com/sshaldi",
                "https://www.twitter.com/sshaldi",
              ],
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {/* Google Tag Manager (noscript) - Only load if tracking is enabled */}
        {process.env.NEXT_PUBLIC_ENABLE_TRACKING !== 'false' && (
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-KTP32WN"
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}
        <AuthSessionProvider>
          <PromoBar />
          <Header />
          {children}
          <Footer />
        </AuthSessionProvider>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}

