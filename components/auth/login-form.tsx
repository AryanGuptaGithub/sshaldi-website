
"use client"

import React, { useState, useEffect } from "react"
import { signIn, useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Image from "next/image"
import { Eye, EyeOff, Mail, Lock, AlertCircle, CheckCircle2, Loader2, ShieldCheck, Sparkles } from "lucide-react"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")

  const isSubmitting = isLoading || isRedirecting
  const router = useRouter()
  const { data: session, update } = useSession()

  useEffect(() => {
    if (session?.user) {
      setIsRedirecting(true)

      if (session.user.role === "admin") {
        router.push("/admin")
      } else {
        router.push("/")
      }
    }
  }, [session, router])

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email) {
      setEmailError("Email is required")
      return false
    }
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address")
      return false
    }
    setEmailError("")
    return true
  }

  const validatePassword = (password: string) => {
    if (!password) {
      setPasswordError("Password is required")
      return false
    }
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters")
      return false
    }
    setPasswordError("")
    return true
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    const isEmailValid = validateEmail(email)
    const isPasswordValid = validatePassword(password)

    if (!isEmailValid || !isPasswordValid) {
      return
    }

    setIsLoading(true)

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        if (result.error === "CredentialsSignin") {
          setError("Invalid email or password. Please try again.")
        } else {
          setError(result.error)
        }
        return
      }

      if (result?.ok) {
        setIsRedirecting(true)
        await update()
        return
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center  py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* Left Side - Welcome Section */}
          <div className="hidden lg:flex flex-col justify-center space-y-8 px-8">
            <div className="space-y-6">
              {/* Logo */}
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

              {/* Welcome Text */}
              <div className="space-y-4">
                <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                  Welcome Back to
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-500">
                    Shuddha Soneri Haldi
                  </span>
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Your journey to radiant skin continues here. Sign in to access exclusive products and personalized recommendations.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Premium Products</h3>
                    <p className="text-sm text-gray-600">Access to exclusive skincare collections</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Secure & Safe</h3>
                    <p className="text-sm text-gray-600">Your data protected with encryption</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Expert Guidance</h3>
                    <p className="text-sm text-gray-600">Personalized skincare recommendations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Logo - Only visible on small screens */}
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your Shuddha Soneri Haldi account</p>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <Card className="border-2 border-gray-200 shadow-2xl bg-white">
              <CardHeader className="space-y-2 pb-6 bg-gradient-to-br from-amber-50 via-white to-amber-50/50">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Sign In
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  Enter your credentials to access your account
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                <form onSubmit={onSubmit} className="space-y-5">
                  {/* Error Alert */}
                  {error && (
                    <Alert variant="destructive" className="bg-red-50 border-2 border-red-300 animate-in fade-in slide-in-from-top-2 duration-300">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <AlertDescription className="ml-2 text-red-800 font-medium">
                        {error}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Email Field */}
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
                          setEmail(e.target.value)
                          if (emailError) validateEmail(e.target.value)
                        }}
                        onBlur={() => validateEmail(email)}
                        className={`pl-4 pr-10 h-12 text-base border-2 transition-all duration-200 ${emailError
                            ? "border-red-400 focus:border-red-500 bg-red-50"
                            : email && !emailError
                              ? "border-green-400 focus:border-green-500 bg-green-50"
                              : "border-gray-300 focus:border-amber-500 hover:border-amber-400"
                          }`}
                        disabled={isSubmitting}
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

                  {/* Password Field */}
                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Lock className="h-4 w-4 text-amber-600" />
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value)
                          if (passwordError) validatePassword(e.target.value)
                        }}
                        onBlur={() => validatePassword(password)}
                        className={`pl-4 pr-10 h-12 text-base border-2 transition-all duration-200 ${passwordError
                            ? "border-red-400 focus:border-red-500 bg-red-50"
                            : password && !passwordError
                              ? "border-green-400 focus:border-green-500 bg-green-50"
                              : "border-gray-300 focus:border-amber-500 hover:border-amber-400"
                          }`}
                        disabled={isSubmitting}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-amber-600 transition-colors p-1 rounded-md hover:bg-amber-50"
                        disabled={isSubmitting}
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                    {passwordError && (
                      <p className="text-sm text-red-600 flex items-center gap-1 font-medium animate-in slide-in-from-top-1 duration-200">
                        <AlertCircle className="h-4 w-4" />
                        {passwordError}
                      </p>
                    )}
                  </div>

                  {/* Forgot Password Link */}
                  <div className="cursor-pointer flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => router.push("/auth/forgot-password")}
                      className="cursor-pointer text-sm text-amber-700 hover:text-amber-800 font-semibold hover:underline transition-all duration-200 text-left"
                      disabled={isLoading}
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="cursor-pointer w-full h-12 text-base bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {isRedirecting ? "Redirecting..." : "Signing in..."}
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="cursor-pointer mr-2 h-5 w-5 " />
                        Sign In
                      </>
                    )}
                  </Button>
                </form>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-600 font-medium">
                      New to Shuddha Soneri Haldi?
                    </span>
                  </div>
                </div>

                {/* Register Link */}
                <div className="text-center">
                  <p className="text-base text-gray-700">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      onClick={() => router.push("/auth/register")}
                      className="cursor-pointer text-amber-700 hover:text-amber-800 font-bold hover:underline transition-colors inline-flex items-center gap-1"
                      disabled={isLoading}
                    >
                      Create one now
                      <span className="text-lg">→</span>
                    </button>
                  </p>
                </div>

                {/* Security Note - Only on mobile */}
                <div className="lg:hidden mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
                    <ShieldCheck className="h-4 w-4 text-amber-600" />
                    <span>Protected by industry-standard encryption</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  )
}