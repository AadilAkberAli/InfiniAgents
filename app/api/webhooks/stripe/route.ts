// app/api/webhooks/stripe/route.ts
// Stripe webhook handler — keeps Supabase subscriptions in sync
// IMPORTANT: This route must NOT use auth middleware (no session check)

import { getStripe } from '@/lib/stripe'
import {
  upsertSubscription,
  setStripeCustomerId,
  getUserByStripeCustomerId,
  getPlanByStripePriceId,
} from '@/lib/queries'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type Stripe from 'stripe'

// Disable body parsing — Stripe needs raw body for signature verification
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing Stripe signature' }, { status: 400 })
  }

  const stripe = getStripe()
  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  console.log(`Stripe webhook: ${event.type}`)

  try {
    switch (event.type) {
      // ── Checkout completed → create initial subscription ───────
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        if (session.mode !== 'subscription') break

        const stripeSubscription = await stripe.subscriptions.retrieve(
          session.subscription as string
        )
        await handleSubscriptionUpdate(stripeSubscription)
        break
      }

      // ── Subscription created / updated ─────────────────────────
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const sub = event.data.object as Stripe.Subscription
        await handleSubscriptionUpdate(sub)
        break
      }

      // ── Subscription canceled ──────────────────────────────────
      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription
        const user = await getUserByStripeCustomerId(sub.customer as string)
        if (!user) break

        await upsertSubscription({
          user_id: user.id,
          stripe_subscription_id: sub.id,
          stripe_customer_id: sub.customer as string,
          status: 'canceled',
          cancel_at_period_end: false,
          canceled_at: new Date(sub.canceled_at! * 1000).toISOString(),
        })
        break
      }

      // ── Payment failed → mark past_due ─────────────────────────
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        if (!invoice.subscription) break

        const sub = await stripe.subscriptions.retrieve(
          invoice.subscription as string
        )
        await handleSubscriptionUpdate(sub, 'past_due')
        break
      }

      // ── Customer created — store Stripe ID ────────────────────
      case 'customer.created': {
        const customer = event.data.object as Stripe.Customer
        const supabaseId = customer.metadata?.supabase_user_id
        if (supabaseId) {
          await setStripeCustomerId(supabaseId, customer.id)
        }
        break
      }

      default:
        // Unhandled event types — safe to ignore
        break
    }
  } catch (err) {
    console.error(`Error processing webhook ${event.type}:`, err)
    return NextResponse.json({ error: 'Webhook processing error' }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}

// ── Shared subscription upsert logic ─────────────────────────
async function handleSubscriptionUpdate(
  sub: Stripe.Subscription,
  forceStatus?: string
) {
  const user = await getUserByStripeCustomerId(sub.customer as string)
  if (!user) {
    console.warn(`No user found for Stripe customer: ${sub.customer}`)
    return
  }

  // Determine plan from price ID
  const priceId = sub.items.data[0]?.price.id
  const plan = priceId ? await getPlanByStripePriceId(priceId) : null

  // Determine billing interval
  const interval = sub.items.data[0]?.price.recurring?.interval === 'year'
    ? 'annual'
    : 'monthly'

  await upsertSubscription({
    user_id: user.id,
    plan_id: plan?.id,
    stripe_subscription_id: sub.id,
    stripe_customer_id: sub.customer as string,
    status: (forceStatus ?? sub.status) as any,
    billing_interval: interval,
    current_period_start: new Date(sub.current_period_start * 1000).toISOString(),
    current_period_end:   new Date(sub.current_period_end   * 1000).toISOString(),
    trial_start: sub.trial_start
      ? new Date(sub.trial_start * 1000).toISOString() : null,
    trial_end: sub.trial_end
      ? new Date(sub.trial_end * 1000).toISOString() : null,
    cancel_at_period_end: sub.cancel_at_period_end,
    canceled_at: sub.canceled_at
      ? new Date(sub.canceled_at * 1000).toISOString() : null,
  })
}
