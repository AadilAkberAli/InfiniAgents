// components/dashboard/BillingPanel.tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { SubscriptionWithPlan, PricingPlan } from '@/types/database'

const STATUS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  active:     { bg: 'rgba(52,211,153,0.1)',  text: '#34D399', border: 'rgba(52,211,153,0.25)' },
  trialing:   { bg: 'rgba(255,181,71,0.1)',  text: '#FFB547', border: 'rgba(255,181,71,0.25)' },
  past_due:   { bg: 'rgba(239,68,68,0.1)',   text: '#F87171', border: 'rgba(239,68,68,0.25)' },
  canceled:   { bg: 'rgba(160,168,210,0.1)', text: 'var(--ia-text-muted)', border: 'rgba(160,168,210,0.1)' },
  incomplete: { bg: 'rgba(239,68,68,0.1)',   text: '#F87171', border: 'rgba(239,68,68,0.25)' },
}

export default function BillingPanel({
  subscription, plans,
}: {
  subscription: SubscriptionWithPlan | null
  plans: PricingPlan[]
}) {
  const [canceling, setCanceling] = useState(false)
  const [message, setMessage]     = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null)

  const status     = subscription?.status ?? 'none'
  const statusStyle = STATUS_COLORS[status] ?? STATUS_COLORS.canceled
  const plan        = subscription?.plan
  const periodEnd   = subscription?.current_period_end
    ? new Date(subscription.current_period_end).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null
  const trialEnd = subscription?.trial_end
    ? new Date(subscription.trial_end).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null

  async function handleCancel() {
    if (!confirm('Cancel your subscription? You keep access until the end of the current billing period.')) return
    setCanceling(true)
    const res = await fetch('/api/user/subscription', { method: 'DELETE' })
    if (res.ok) {
      setMessage({ type: 'success', text: 'Subscription canceled. You have access until ' + periodEnd + '.' })
    } else {
      setMessage({ type: 'error', text: 'Failed to cancel. Please contact support.' })
    }
    setCanceling(false)
  }

  async function handleUpgrade(planSlug: string) {
    setCheckoutLoading(planSlug)
    const res = await fetch('/api/user/subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planSlug, interval: subscription?.billing_interval ?? 'monthly' }),
    })
    const { url, error } = await res.json()
    if (url) { window.location.href = url }
    else { setMessage({ type: 'error', text: error ?? 'Checkout failed.' }); setCheckoutLoading(null) }
  }

  return (
    <div style={{ maxWidth: 800 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="ia-h3" style={{ marginBottom: 4 }}>Billing & Subscription</h1>
        <p style={{ fontSize: 14, color: 'var(--ia-text-secondary)' }}>Manage your plan, payment method, and invoices.</p>
      </div>

      {message && (
        <div style={{
          padding: '12px 16px', borderRadius: 10, marginBottom: 20,
          background: message.type === 'success' ? 'rgba(52,211,153,0.1)' : 'rgba(239,68,68,0.1)',
          border: `1px solid ${message.type === 'success' ? 'rgba(52,211,153,0.3)' : 'rgba(239,68,68,0.3)'}`,
          color: message.type === 'success' ? '#34D399' : '#F87171', fontSize: 13,
        }}>{message.text}</div>
      )}

      {/* Current plan */}
      <div style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 16, padding: 24, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ia-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Current Plan</div>
            <div style={{ fontFamily: 'var(--ia-font-display)', fontSize: 26, fontWeight: 800, marginBottom: 4 }}>
              {plan?.name ?? 'No plan'}
            </div>
            {plan && (
              <div style={{ fontSize: 14, color: 'var(--ia-text-secondary)' }}>
                ${Math.round((subscription?.billing_interval === 'annual' ? plan.price_annual : plan.price_monthly) / 100)}/month
                {subscription?.billing_interval === 'annual' && <span style={{ color: '#00E5CC', marginLeft: 8 }}>· Billed annually</span>}
              </div>
            )}
          </div>
          <span style={{
            padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 600,
            textTransform: 'capitalize', background: statusStyle.bg,
            color: statusStyle.text, border: `1px solid ${statusStyle.border}`,
          }}>{status === 'trialing' ? 'Free Trial' : status}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
          {[
            { label: 'Status', value: status === 'trialing' ? `Trial ends ${trialEnd}` : status === 'active' ? 'Active' : status },
            { label: 'Renews', value: subscription?.cancel_at_period_end ? `Cancels ${periodEnd}` : periodEnd ?? '—' },
            { label: 'AI Actions', value: (plan?.limits as any)?.ai_actions === -1 ? 'Unlimited' : `${(plan?.limits as any)?.ai_actions?.toLocaleString() ?? '5,000'} / month` },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ fontSize: 11, color: 'var(--ia-text-muted)', marginBottom: 5 }}>{label}</div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{value}</div>
            </div>
          ))}
        </div>

        {subscription && !subscription.cancel_at_period_end && status !== 'canceled' && (
          <div style={{ marginTop: 18, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={handleCancel}
              disabled={canceling}
              style={{
                background: 'transparent', border: '1px solid rgba(239,68,68,0.3)',
                color: '#F87171', padding: '9px 20px', borderRadius: 20,
                fontSize: 13, cursor: 'pointer', opacity: canceling ? 0.6 : 1,
              }}
            >
              {canceling ? 'Canceling…' : 'Cancel subscription'}
            </button>
          </div>
        )}

        {subscription?.cancel_at_period_end && (
          <div style={{ marginTop: 14, padding: '10px 14px', background: 'rgba(255,181,71,0.1)', border: '1px solid rgba(255,181,71,0.25)', borderRadius: 8 }}>
            <p style={{ fontSize: 13, color: '#FFB547' }}>
              Your subscription is set to cancel on {periodEnd}. You can reactivate anytime before then.
            </p>
          </div>
        )}
      </div>

      {/* Upgrade options */}
      <div>
        <h2 className="ia-h4" style={{ marginBottom: 14 }}>Available Plans</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
          {plans.map(p => {
            const isCurrent = p.id === subscription?.plan_id
            const price = Math.round(p.price_monthly / 100)
            return (
              <div key={p.id} style={{
                background: isCurrent ? 'rgba(124,92,252,0.08)' : 'var(--ia-glass-bg)',
                border: `1px solid ${isCurrent ? 'rgba(124,92,252,0.35)' : 'var(--ia-glass-border)'}`,
                borderRadius: 14, padding: '18px 18px', display: 'flex', flexDirection: 'column', gap: 12,
              }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: p.accent_color ?? '#7C5CFC', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{p.name}</div>
                <div style={{ fontFamily: 'var(--ia-font-display)', fontSize: 28, fontWeight: 800 }}>${price}<span style={{ fontSize: 13, fontWeight: 400, color: 'var(--ia-text-muted)' }}>/mo</span></div>
                {isCurrent ? (
                  <div style={{ textAlign: 'center', padding: '9px', background: 'rgba(124,92,252,0.1)', borderRadius: 8, fontSize: 12, color: 'var(--ia-accent-light)', fontWeight: 500 }}>
                    Current plan
                  </div>
                ) : (
                  <button
                    onClick={() => handleUpgrade(p.slug)}
                    disabled={!!checkoutLoading}
                    style={{
                      padding: '9px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                      background: `${p.accent_color ?? '#7C5CFC'}20`,
                      color: p.accent_color ?? '#7C5CFC',
                      border: `1px solid ${p.accent_color ?? '#7C5CFC'}40`,
                      opacity: checkoutLoading === p.slug ? 0.6 : 1,
                    }}
                  >
                    {checkoutLoading === p.slug ? 'Redirecting…' : p.slug === 'enterprise' ? 'Contact sales' : 'Switch plan →'}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div style={{ marginTop: 24, padding: '14px 18px', background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 10 }}>
        <p style={{ fontSize: 13, color: 'var(--ia-text-muted)' }}>
          Need an invoice or have billing questions?{' '}
          <a href="mailto:billing@infiniagents.ai" style={{ color: 'var(--ia-accent)', textDecoration: 'none' }}>billing@infiniagents.ai</a>
        </p>
      </div>
    </div>
  )
}
