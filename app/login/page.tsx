"use client"

import type React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const DEMO_CREDENTIALS = {
    email: "demo@projecthub.com",
    password: "Demo@123",
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (isSignUp) {
        // Sign up logic
        if (email && password) {
          const users = JSON.parse(localStorage.getItem("users") || "[]")
          if (users.find((u: any) => u.email === email)) {
            setError("Email already registered")
            setLoading(false)
            return
          }
          users.push({ email, password, name: email.split("@")[0] })
          localStorage.setItem("users", JSON.stringify(users))
          localStorage.setItem("currentUser", JSON.stringify({ email, name: email.split("@")[0] }))
          router.push("/dashboard")
        }
      } else {
        // Login logic
        if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
          localStorage.setItem("currentUser", JSON.stringify({ email: DEMO_CREDENTIALS.email, name: "Demo User" }))
          router.push("/dashboard")
        } else {
          const users = JSON.parse(localStorage.getItem("users") || "[]")
          const user = users.find((u: any) => u.email === email && u.password === password)
          if (user) {
            localStorage.setItem("currentUser", JSON.stringify({ email: user.email, name: user.name }))
            router.push("/dashboard")
          } else {
            setError("Invalid email or password")
          }
        }
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="bg-card border border-border rounded-lg p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">{isSignUp ? "Create Account" : "Welcome Back"}</h1>
            <p className="text-muted-foreground mb-8">
              {isSignUp ? "Join ProjectHub today" : "Sign in to your account"}
            </p>

            {!isSignUp && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm font-semibold text-blue-900 mb-2">Demo Credentials:</p>
                <p className="text-sm text-blue-800">Email: {DEMO_CREDENTIALS.email}</p>
                <p className="text-sm text-blue-800">Password: {DEMO_CREDENTIALS.password}</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Loading..." : isSignUp ? "Sign Up" : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-muted-foreground">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button
                  onClick={() => {
                    setIsSignUp(!isSignUp)
                    setError("")
                  }}
                  className="text-primary hover:underline font-medium"
                >
                  {isSignUp ? "Sign In" : "Sign Up"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
