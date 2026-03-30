// components/sections/PricingSection.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { PricingPlan } from '@/types/database'

// Colour map: applied per plan slug so new plans in DB can still look right
const PLAN_COLORS: Record<string, { accent: string; glow: string }> = {
  starter:    { accent: '#7C5CFC', glow: 'rgba(124,92,252,0.15)' },
  growth:     { accent: '#00E5CC', glow: 'rgba(0,229,204,0.15)' },
  enterprise: { accent: '#A78BFF', glow: 'rgba(167,139,255,0.15)' },
}
const DEFAULT_COLOR = { accent: '#7C5CFC', glow: 'rgba(124,92,252,0.15)' }

function CheckIcon({ color }: { color: string }) {
  return (
    <div style={{
      width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
      background: `${color}20`, border: `1px solid ${color}40`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1,
    }}>
      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
        <path d="M1 3L3 5L7 1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  )
}

function PlanCard({ plan, isAnnual }: { plan: PricingPlan; isAnnual: boolean }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const colors = PLAN_COLORS[plan.slug] ?? {
    accent: plan.accent_color ?? DEFAULT_COLOR.accent,
    glow:   plan.glow_color  ?? DEFAULT_COLOR.glow,
  }

  const priceInCents = isAnnual ? plan.price_annual : plan.price_monthly
  const priceDisplay = Math.round(priceInCents / 100)
  const savingsPerMonth = Math.round((plan.price_monthly - plan.price_annual) / 100)
  const features: string[] = Array.isArray(plan.features) ? plan.features : []

  async function handleSubscribe() {
    setLoading(true)
    setError(null)
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { router.push('/login'); return }

    if (plan.slug === 'enterprise') {
      window.location.href = 'mailto:hello@infiniagents.ai?subject=Enterprise%20Enquiry'
      setLoading(false)
      return
    }

    try {
      const res = await fetch('/api/user/subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planSlug: plan.slug, interval: isAnnual ? 'annual' : 'monthly' }),
      })
      const { url, error: apiError } = await res.json()
      if (apiError || !url) throw new Error(apiError ?? 'Checkout failed')
      window.location.href = url
    } catch (err: any) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div style={{
      position: 'relative',
      background: plan.is_featured ? `${colors.glow}` : 'var(--ia-glass-bg)',
      border: `1px solid ${plan.is_featured ? `${colors.accent}50` : 'var(--ia-glass-border)'}`,
      borderRadius: 'var(--ia-radius-xl)',
      padding: plan.is_featured ? '36px 32px' : '28px 28px',
      display: 'flex', flexDirection: 'column', gap: 22,
      transform: plan.is_featured ? 'scale(1.03)' : 'none',
      boxShadow: plan.is_featured
        ? `0 0 60px ${colors.glow}, 0 4px 32px rgba(0,0,0,0.4)`
        : '0 4px 28px rgba(0,0,0,0.3)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      transition: 'box-shadow 0.3s',
    }}>
      <div aria-hidden style={{
        position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)',
        width: 200, height: 100, background: colors.glow, filter: 'blur(40px)',
        borderRadius: '50%', pointerEvents: 'none',
      }}/>
      {plan.is_featured && (
        <div style={{
          position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
          background: `linear-gradient(135deg, ${colors.accent}, ${colors.accent}CC)`,
          color: '#050E0C', fontSize: 10, fontWeight: 700,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          padding: '5px 18px', borderRadius: 20, whiteSpace: 'nowrap',
        }}>Most Popular</div>
      )}

      {/* Header */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: colors.accent, textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>
          {plan.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
          <span style={{ fontFamily: 'var(--ia-font-display)', fontSize: 44, fontWeight: 800, lineHeight: 1 }}>
            ${priceDisplay}
          </span>
          <span style={{ fontSize: 13, color: 'var(--ia-text-muted)' }}>/mo</span>
        </div>
        {isAnnual && savingsPerMonth > 0 && (
          <div style={{ fontSize: 12, color: '#00E5CC', marginBottom: 6 }}>Save ${savingsPerMonth}/mo billed annually</div>
        )}
        {plan.tagline && <p style={{ fontSize: 13, color: 'var(--ia-text-secondary)', marginTop: 6 }}>{plan.tagline}</p>}
      </div>

      {/* CTA */}
      <button onClick={handleSubscribe} disabled={loading} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        padding: '13px 20px', borderRadius: 'var(--ia-radius-full)',
        fontSize: 14, fontWeight: 500, cursor: loading ? 'default' : 'pointer',
        opacity: loading ? 0.7 : 1,
        background: plan.is_featured ? `linear-gradient(135deg, ${colors.accent}, ${colors.accent}CC)` : 'transparent',
        color: plan.is_featured ? '#050E0C' : colors.accent,
        border: `1px solid ${colors.accent}${plan.is_featured ? '00' : '60'}`,
        boxShadow: plan.is_featured ? `0 0 20px ${colors.glow}` : 'none',
        transition: 'all 0.25s',
      }}>
        {loading ? 'Redirecting…' : `${plan.cta_label} →`}
      </button>
      {error && <p style={{ fontSize: 12, color: '#F87171', textAlign: 'center', marginTop: -10 }}>{error}</p>}

      <div style={{ height: 1, background: 'rgba(255,255,255,0.06)' }}/>

      {/* Features */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ fontSize: 10, color: 'var(--ia-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2 }}>
          Includes
        </div>
        {features.map(feat => (
          <div key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <CheckIcon color={colors.accent}/>
            <span style={{ fontSize: 13, color: 'var(--ia-text-secondary)', lineHeight: 1.5 }}>{feat}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PricingSection({ plans }: { plans: PricingPlan[] }) {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section id="pricing" className="ia-section">
      <div className="ia-container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="ia-eyebrow">Simple pricing</div>
          <h2 className="ia-h2" style={{ marginBottom: 14 }}>
            Less than one hire.<br/>
            <span className="ia-gradient-text">Seven times the output.</span>
          </h2>
          <p className="ia-lead" style={{ margin: '0 auto 28px' }}>
            All plans include a 14-day free trial. No credit card required.
          </p>

          {/* Billing toggle */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: 5, background: 'var(--ia-glass-bg)',
            border: '1px solid var(--ia-glass-border)', borderRadius: 'var(--ia-radius-full)',
          }}>
            {[
              { label: 'Monthly', value: false },
              { label: 'Annual', value: true, badge: 'Save 20%' },
            ].map(opt => (
              <button key={String(opt.value)} onClick={() => setIsAnnual(opt.value)} style={{
                padding: '8px 20px', borderRadius: 'var(--ia-radius-full)', border: 'none',
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
                background: isAnnual === opt.value ? 'var(--ia-accent)' : 'transparent',
                color: isAnnual === opt.value ? '#fff' : 'var(--ia-text-secondary)',
                transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', gap: 7,
              }}>
                {opt.label}
                {opt.badge && (
                  <span style={{
                    fontSize: 10, background: 'rgba(0,229,204,0.2)', color: '#00E5CC',
                    border: '1px solid rgba(0,229,204,0.3)', borderRadius: 20, padding: '2px 8px',
                  }}>{opt.badge}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards — driven by Supabase data */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(plans.length, 3)}, 1fr)`,
          gap: 20, alignItems: 'center',
        }}>
          {plans.map(plan => (
            <PlanCard key={plan.id} plan={plan} isAnnual={isAnnual}/>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 44 }}>
          <p style={{ fontSize: 13, color: 'var(--ia-text-muted)' }}>
            All plans include SSL, 99.9% uptime SLA, data export, and GDPR compliance.{' '}
            <a href="mailto:hello@infiniagents.ai" style={{ color: 'var(--ia-accent)', textDecoration: 'none' }}>Talk to us</a> for custom plans.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #pricing .ia-container > div:nth-child(3) { grid-template-columns: 1fr !important; }
          #pricing .ia-container > div:nth-child(3) > div { transform: none !important; }
        }
      `}</style>
    </section>
  )
}
