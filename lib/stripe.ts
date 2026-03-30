// lib/stripe.ts
// Stripe server-side helpers

import Stripe from 'stripe'

// Singleton pattern — avoids creating multiple Stripe instances
let stripeInstance: Stripe | null = null

export function getStripe(): Stripe {
  if (!stripeInstance) {
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2024-06-20',
      typescript: true,
    })
  }
  return stripeInstance
}

// ── Price ID helpers ────────────────────────────────────────
// Maps plan slug + billing interval to Stripe Price IDs from env
export function getPriceId(slug: string, interval: 'monthly' | 'annual'): string {
  const map: Record<string, string | undefined> = {
    'starter-monthly':    process.env.STRIPE_STARTER_MONTHLY_PRICE_ID,
    'starter-annual':     process.env.STRIPE_STARTER_ANNUAL_PRICE_ID,
    'growth-monthly':     process.env.STRIPE_GROWTH_MONTHLY_PRICE_ID,
    'growth-annual':      process.env.STRIPE_GROWTH_ANNUAL_PRICE_ID,
    'enterprise-monthly': process.env.STRIPE_ENTERPRISE_MONTHLY_PRICE_ID,
    'enterprise-annual':  process.env.STRIPE_ENTERPRISE_ANNUAL_PRICE_ID,
  }
  const key = `${slug}-${interval}`
  const priceId = map[key]
  if (!priceId) throw new Error(`Missing Stripe price ID for: ${key}`)
  return priceId
}

// ── Create or retrieve Stripe customer ──────────────────────
export async function getOrCreateStripeCustomer(
  stripe: Stripe,
  userId: string,
  email: string,
  existingCustomerId?: string | null
): Promise<string> {
  if (existingCustomerId) {
    return existingCustomerId
  }
  const customer = await stripe.customers.create({
    email,
    metadata: { supabase_user_id: userId },
  })
  return customer.id
}

// ── Format price for display ────────────────────────────────
export function formatPrice(cents: number): string {
  return (cents / 100).toFixed(0)
}
