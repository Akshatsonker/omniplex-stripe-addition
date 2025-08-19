# Omniplex Pro - Stripe Integration

This Next.js application demonstrates Stripe payment integration in test mode.

## Setup Instructions

### 1. Stripe Configuration
1. Create a free Stripe account at https://dashboard.stripe.com/register
2. Get your test API keys from the Stripe Dashboard
3. Add the keys to your environment variables:
   - `STRIPE_PUBLISHABLE_KEY=pk_test_...`
   - `STRIPE_SECRET_KEY=sk_test_...`

### 2. Test Payment
Use the test card number: `4242 4242 4242 4242`
- Any future expiry date
- Any 3-digit CVC
- Any postal code

### 3. Azure Deployment
1. Create Azure account: https://azure.microsoft.com/en-us/free/
2. Deploy using Azure Static Web Apps or App Service
3. Set environment variables in Azure portal (Settings > Configuration)
4. Update NEXTAUTH_URL to your Azure domain

## Features
- Stripe Checkout integration
- Test mode with $10 Pro Plan
- Success/Cancel flow handling
- Responsive design with Tailwind CSS
- Ready for Azure deployment

## Environment Variables Required
- `STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `NEXTAUTH_URL` (for production)
