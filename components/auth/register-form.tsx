"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Image from "next/image";
// import { trackCompleteRegistration } from "@/lib/facebook-pixel";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck, Sparkles, UserRound, Verified } from "lucide-react";
import OtpForm from "./otp-form";

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user) {
      router.push("/");
    }
  }, [session, router]);

  const validateName = (value: string) => {
    if (!value.trim()) {
      setNameError("Name is required");
      return false;
    }
    if (value.trim().length < 2) {
      setNameError("Please enter your full name");
      return false;
    }
    setNameError("");
    return true;
  };

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value.trim()) {
      setEmailError("Email is required");
      return false;
    }
    if (!emailRegex.test(value.trim())) {
      setEmailError("Please enter a valid email address");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError("Password is required");
      return false;
    }
    if (value.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const validateConfirmPassword = (value: string) => {
    if (!value) {
      setConfirmError("Please confirm your password");
      return false;
    }
    if (value !== password) {
      setConfirmError("Passwords do not match");
      return false;
    }
    setConfirmError("");
    return true;
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const isNameValid = validateName(name);
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmValid = validateConfirmPassword(confirmPassword);

    if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmValid) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, confirmPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      try {
        // trackCompleteRegistration(email, "completed");
      } catch (_) { }

      setShowOtp(true);
      return;
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (showOtp) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/60 via-white to-white">
        <Card className="w-full max-w-lg border-2 border-gray-200 shadow-2xl">
          <CardHeader className="space-y-2 pb-6 bg-gradient-to-br from-amber-50 via-white to-amber-50/50">
            <CardTitle className="text-2xl font-bold text-gray-900">Verify Your Email</CardTitle>
            <CardDescription className="text-gray-600 text-base">
              Enter the verification code we sent to <span className="font-semibold text-gray-900">{email}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <OtpForm
              email={email}
              onSuccess={() => {
                router.push("/auth/login?registered=true&verified=true");
              }}
            />
            <div className="mt-6 text-center text-sm text-gray-700">
              Already verified?{" "}
              <button
                type="button"
                onClick={() => router.push("/auth/login")}
                className="text-amber-700 hover:text-amber-800 font-semibold hover:underline"
                disabled={isLoading}
              >
                Sign in here
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="hidden lg:flex flex-col justify-center space-y-8 px-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-4 border-amber-400 bg-white">
                  <Image
                    src="/companylogo.jpg"
                    alt="Shuddha Soneri Haldi Logo"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Shuddha Soneri Haldi</h2>
                  <p className="text-sm text-gray-600">Premium Turmeric & Wellness</p>
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                  Join the Shuddha Soneri Haldi
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-500">
                    Glow Community
                  </span>
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Create your account to access curated skincare routines, exclusive offers, and personalized beauty guidance tailored just for you.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Curated Experiences</h3>
                    <p className="text-sm text-gray-600">Tailored skincare journeys designed by experts</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Secure & Private</h3>
                    <p className="text-sm text-gray-600">Your information stays protected with us</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Verified className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Verified Results</h3>
                    <p className="text-sm text-gray-600">Trusted by thousands of radiant customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:hidden text-center mb-6">
            <div className="flex justify-center mb-4">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-lg border-4 border-amber-400 bg-white">
                <Image
                  src="/companylogo.jpg"
                  alt="Shuddha Soneri Haldi Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
            <p className="text-gray-600">Join Shuddha Soneri Haldi and unlock premium wellness</p>
          </div>

          <div className="w-full max-w-md mx-auto lg:mx-0">
            <Card className="border-2 border-gray-200 shadow-2xl bg-white">
              <CardHeader className="space-y-2 pb-6 bg-gradient-to-br from-amber-50 via-white to-amber-50/50">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Create Account
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  Fill in your details to start your Shuddha Soneri Haldi journey
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                <form onSubmit={onSubmit} className="space-y-5">
                  {error && (
                    <Alert variant="destructive" className="bg-red-50 border-2 border-red-300 animate-in fade-in slide-in-from-top-2 duration-300">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <AlertDescription className="ml-2 text-red-800 font-medium">
                        {error}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <UserRound className="h-4 w-4 text-amber-600" />
                      Full Name
                    </label>
                    <div className="relative">
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (nameError) validateName(e.target.value);
                        }}
                        onBlur={() => validateName(name)}
                        className={`pl-4 pr-10 h-12 text-base border-2 transition-all duration-200 ${nameError
                          ? "border-red-400 focus:border-red-500 bg-red-50"
                          : name && !nameError
                            ? "border-green-400 focus:border-green-500 bg-green-50"
                            : "border-gray-300 focus:border-amber-500 hover:border-amber-400"
                          }`}
                        disabled={isLoading}
                      />
                      {name && !nameError && (
                        <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-green-600 animate-in zoom-in duration-200" />
                      )}
                    </div>
                    {nameError && (
                      <p className="text-sm text-red-600 flex items-center gap-1 font-medium animate-in slide-in-from-top-1 duration-200">
                        <AlertCircle className="h-4 w-4" />
                        {nameError}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-amber-600" />
                      Email Address
                    </label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) validateEmail(e.target.value);
                        }}
                        onBlur={() => validateEmail(email)}
                        className={`pl-4 pr-10 h-12 text-base border-2 transition-all duration-200 ${emailError
                          ? "border-red-400 focus:border-red-500 bg-red-50"
                          : email && !emailError
                            ? "border-green-400 focus:border-green-500 bg-green-50"
                            : "border-gray-300 focus:border-amber-500 hover:border-amber-400"
                          }`}
                        disabled={isLoading}
                      />
                      {email && !emailError && (
                        <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-green-600 animate-in zoom-in duration-200" />
                      )}
                    </div>
                    {emailError && (
                      <p className="text-sm text-red-600 flex items-center gap-1 font-medium animate-in slide-in-from-top-1 duration-200">
                        <AlertCircle className="h-4 w-4" />
                        {emailError}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Lock className="h-4 w-4 text-amber-600" />
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a secure password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (passwordError) validatePassword(e.target.value);
                          if (confirmPassword) validateConfirmPassword(confirmPassword);
                        }}
                        onBlur={() => validatePassword(password)}
                        className={`pl-4 pr-10 h-12 text-base border-2 transition-all duration-200 ${passwordError
                          ? "border-red-400 focus:border-red-500 bg-red-50"
                          : password && !passwordError
                            ? "border-green-400 focus:border-green-500 bg-green-50"
                            : "border-gray-300 focus:border-amber-500 hover:border-amber-400"
                          }`}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-amber-600 transition-colors p-1 rounded-md hover:bg-amber-50"
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {passwordError && (
                      <p className="text-sm text-red-600 flex items-center gap-1 font-medium animate-in slide-in-from-top-1 duration-200">
                        <AlertCircle className="h-4 w-4" />
                        {passwordError}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Lock className="h-4 w-4 text-amber-600" />
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Re-enter your password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (confirmError) validateConfirmPassword(e.target.value);
                        }}
                        onBlur={() => validateConfirmPassword(confirmPassword)}
                        className={`pl-4 pr-10 h-12 text-base border-2 transition-all duration-200 ${confirmError
                          ? "border-red-400 focus:border-red-500 bg-red-50"
                          : confirmPassword && !confirmError
                            ? "border-green-400 focus:border-green-500 bg-green-50"
                            : "border-gray-300 focus:border-amber-500 hover:border-amber-400"
                          }`}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-amber-600 transition-colors p-1 rounded-md hover:bg-amber-50"
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {confirmError && (
                      <p className="text-sm text-red-600 flex items-center gap-1 font-medium animate-in slide-in-from-top-1 duration-200">
                        <AlertCircle className="h-4 w-4" />
                        {confirmError}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="cursor-pointer w-full h-12 text-base bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="mr-2 h-5 w-5" />
                        Create Account
                      </>
                    )}
                  </Button>
                </form>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-600 font-medium">
                      Already a member?
                    </span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-base text-gray-700">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => router.push("/auth/login")}
                      className="cursor-pointer text-amber-700 hover:text-amber-800 font-bold hover:underline transition-colors inline-flex items-center gap-1"
                      disabled={isLoading}
                    >
                      Sign in now
                      <span className="text-lg">→</span>
                    </button>
                  </p>
                </div>

                <div className="lg:hidden mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
                    <ShieldCheck className="h-4 w-4 text-amber-600" />
                    <span>Secure registration powered by Shuddha Soneri Haldi</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
