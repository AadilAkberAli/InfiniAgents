// app/api/user/subscription/route.ts
// GET: fetch current user subscription
// POST: create Stripe checkout session (subscribe)
// DELETE: cancel subscription at period end

import { createRouteClient } from '@/lib/supabase/server'
import { getStripe, getPriceId, getOrCreateStripeCustomer } from '@/lib/stripe'
import {
  getUserSubscription,
  setStripeCustomerId,
  getPlanBySlug,
} from '@/lib/queries'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// ── GET /api/user/subscription ───────────────────────────────
export async function GET() {
  const supabase = createRouteClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const subscription = await getUserSubscription(session.user.id)
  return NextResponse.json({ subscription })
}

// ── POST /api/user/subscription — Create checkout session ────
export async function POST(request: NextRequest) {
  const supabase = createRouteClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { planSlug, interval = 'monthly' } = body as {
    planSlug: string
    interval: 'monthly' | 'annual'
  }

  if (!planSlug) {
    return NextResponse.json({ error: 'planSlug is required' }, { status: 400 })
  }

  const plan = await getPlanBySlug(planSlug)
  if (!plan) {
    return NextResponse.json({ error: 'Plan not found' }, { status: 404 })
  }

  try {
    const stripe = getStripe()

    // Fetch user's Stripe customer ID (or create one)
    const { data: user } = await supabase
      .from('users')
      .select('stripe_customer_id')
      .eq('id', session.user.id)
      .single()

    const customerId = await getOrCreateStripeCustomer(
      stripe,
      session.user.id,
      session.user.email!,
      user?.stripe_customer_id
    )

    // Save customer ID if newly created
    if (!user?.stripe_customer_id) {
      await setStripeCustomerId(session.user.id, customerId)
    }

    const priceId = getPriceId(planSlug, interval)
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

    const checkoutSession = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      subscription_data: {
        trial_period_days: 14,
        metadata: {
          supabase_user_id: session.user.id,
          plan_slug: planSlug,
        },
      },
      success_url: `${appUrl}/dashboard?subscription=success`,
      cancel_url:  `${appUrl}/pricing?canceled=true`,
      metadata: {
        supabase_user_id: session.user.id,
        plan_slug: planSlug,
        interval,
      },
      allow_promotion_codes: true,
      billing_address_collection: 'auto',
    })

    return NextResponse.json({ url: checkoutSession.url })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}

// ── DELETE /api/user/subscription — Cancel at period end ─────
export async function DELETE() {
  const supabase = createRouteClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const subscription = await getUserSubscription(session.user.id)
  if (!subscription?.stripe_subscription_id) {
    return NextResponse.json({ error: 'No active subscription' }, { status: 404 })
  }

  const stripe = getStripe()
  await stripe.subscriptions.update(subscription.stripe_subscription_id, {
    cancel_at_period_end: true,
  })

  // Update Supabase record
  await supabase
    .from('subscriptions')
    .update({ cancel_at_period_end: true })
    .eq('stripe_subscription_id', subscription.stripe_subscription_id)

  return NextResponse.json({ success: true })
}
