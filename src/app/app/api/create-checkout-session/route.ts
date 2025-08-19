import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"

export async function POST(request: NextRequest) {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY

    if (!stripeSecretKey) {
      console.error("[v0] STRIPE_SECRET_KEY environment variable is not set")
      return NextResponse.json(
        { error: "Stripe configuration error. Please set STRIPE_SECRET_KEY environment variable." },
        { status: 500 },
      )
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2024-12-18.acacia",
    })

    console.log("[v0] Creating checkout session...")
    const { priceId } = await request.json()

    const origin = request.headers.get("origin")
    const host = request.headers.get("host")

    // Construct base URL with proper scheme
    let baseUrl: string
    if (origin) {
      baseUrl = origin
    } else if (host) {
      // For development, assume http for localhost, https for everything else
      const scheme = host.includes("localhost") ? "http" : "https"
      baseUrl = `${scheme}://${host}`
    } else {
      // Fallback for development
      baseUrl = "http://localhost:3000"
    }

    console.log("[v0] Using base URL:", baseUrl)

    // Create Checkout Sessions from body params
    const session = await stripe.checkout.sessions.create({
      ui_mode: "hosted",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Omniplex Pro Plan",
              description: "Unlock premium features and advanced AI capabilities",
            },
            unit_amount: 1000, // $10.00 in cents
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/cancel`,
    })

    console.log("[v0] Checkout session created successfully")
    return NextResponse.json({ url: session.url })
  } catch (err: any) {
    console.error("[v0] Stripe error:", err)
    return NextResponse.json(
      { error: err.message || "An error occurred while creating the checkout session" },
      { status: err.statusCode || 500 },
    )
  }
}
