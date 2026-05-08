"use client"

import { Suspense, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from "lucide-react"

function VerifyOtpContent() {
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || ""
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setIsLoading(true)
    try {
      const trimmedOtp = otp.trim()
      const res = await fetch("/api/auth/verify-reset-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: trimmedOtp }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Invalid OTP")
      setSuccess("OTP verified successfully")
      setTimeout(() => router.push(`/auth/reset-password?email=${email}&otp=${otp}`), 1000)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="max-w-md w-full space-y-6">
        <h1 className="text-2xl font-bold text-center">Verify OTP</h1>
        <Input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          maxLength={6}
          className="h-12 text-center tracking-widest text-xl border-2 border-gray-300"
        />
        {error && (
          <p className="text-red-600 flex items-center gap-1">
            <AlertCircle className="h-4 w-4" /> {error}
          </p>
        )}
        {success && (
          <p className="text-green-600 flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4" /> {success}
          </p>
        )}
        <Button type="submit" className="w-full h-12" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="animate-spin mr-2 h-5 w-5" />
          ) : (
            <ShieldCheck className="mr-2 h-5 w-5" />
          )} Verify
        </Button>
      </form>
    </div>
  )
}

export default function VerifyOtpPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      }
    >
      <VerifyOtpContent />
    </Suspense>
  )
}