"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, ExternalLink, AlertCircle } from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSetup, setShowSetup] = useState(false)

  const handleUpgrade = async () => {
    setIsLoading(true)
    setError(null)

    try {
      console.log("[v0] Starting checkout session creation...")
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          priceId: "price_test_pro_plan",
        }),
      })

      console.log("[v0] Response status:", response.status)

      if (!response.ok) {
        const errorData = await response.json()
        console.error("[v0] API error response:", errorData)

        if (errorData.error && errorData.error.includes("Stripe configuration")) {
          setShowSetup(true)
          setError("Stripe is not configured yet. Please follow the setup instructions below.")
          return
        }

        throw new Error(errorData.error || `HTTP ${response.status}`)
      }

      const data = await response.json()
      console.log("[v0] Checkout session data:", data)

      if (data.error) {
        throw new Error(data.error)
      }

      if (data.url) {
        console.log("[v0] Redirecting to Stripe checkout...")
        window.location.href = data.url
      } else {
        throw new Error("No checkout URL received")
      }
    } catch (error) {
      console.error("[v0] Error creating checkout session:", error)
      setError(error instanceof Error ? error.message : "An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Omniplex</h1>
            </div>
            <Badge variant="secondary">Test Mode</Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Supercharge Your Productivity</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Unlock premium features and take your experience to the next level with Omniplex Pro.
          </p>
        </div>

        {showSetup && (
          <div className="max-w-2xl mx-auto mb-8">
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-orange-600" />
                  <CardTitle className="text-orange-800">Stripe Setup Required</CardTitle>
                </div>
                <CardDescription className="text-orange-700">
                  To enable payments, you need to configure Stripe test keys.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold text-orange-800 mb-2">Step 1: Get Stripe Test Keys</h4>
                    <ol className="list-decimal list-inside space-y-1 text-orange-700 ml-4">
                      <li>
                        Create a free Stripe account at{" "}
                        <a
                          href="https://dashboard.stripe.com/register"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline inline-flex items-center"
                        >
                          dashboard.stripe.com/register <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      </li>
                      <li>Make sure you're in "Test mode" (toggle in the left sidebar)</li>
                      <li>Go to Developers → API keys</li>
                      <li>Copy your "Secret key" (starts with sk_test_)</li>
                    </ol>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-800 mb-2">Step 2: Add Environment Variable</h4>
                    <p className="text-orange-700">
                      Add <code className="bg-orange-100 px-2 py-1 rounded">STRIPE_SECRET_KEY</code> to your environment
                      variables with your test secret key value.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Pricing Card */}
        <div className="max-w-md mx-auto">
          <Card className="relative overflow-hidden border-2 border-blue-200">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>

            <CardHeader className="text-center pb-4">
              <div className="flex items-center justify-center mb-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <Badge variant="default" className="ml-2">
                  Most Popular
                </Badge>
              </div>
              <CardTitle className="text-2xl">Pro Plan</CardTitle>
              <CardDescription>Perfect for power users</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-gray-900">$10</span>
                <span className="text-gray-600">/month</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  "Unlimited searches",
                  "Advanced AI features",
                  "Priority support",
                  "Export capabilities",
                  "Custom integrations",
                  "Analytics dashboard",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>

            <CardFooter>
              {error && !showSetup && (
                <div className="w-full mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}
              <Button
                onClick={handleUpgrade}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? "Creating checkout..." : "Upgrade to Pro"}
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Test Card Info */}
        <div className="mt-8 text-center">
          <Card className="max-w-md mx-auto bg-yellow-50 border-yellow-200">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-yellow-800 mb-2">Test Mode Active</h3>
              <p className="text-sm text-yellow-700">
                Use test card: <code className="bg-yellow-100 px-2 py-1 rounded">4242 4242 4242 4242</code>
              </p>
              <p className="text-xs text-yellow-600 mt-1">Any expiry date, any CVC, any postal code</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
