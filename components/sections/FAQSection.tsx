// components/sections/FAQSection.tsx
'use client'

import { useState } from 'react'

interface FAQItem { q: string; a: string }

const FALLBACK_FAQ: FAQItem[] = [
  { q: 'Do I need to manage the AI departments daily?', a: 'No — that is the entire point. The Master AI coordinates everything and only surfaces items that genuinely need a human decision.' },
  { q: 'What tools does InfiniAgents connect to?', a: 'We have pre-built integrations with 80+ tools including Notion, Slack, HubSpot, WordPress, Mailchimp, LinkedIn, X, Instagram, and Zapier.' },
  { q: 'Can I choose which departments to activate?', a: 'Yes. Starter plan lets you pick any 3 departments. Growth and Enterprise plans unlock all 7.' },
]

function FAQItem({ item, isOpen, toggle }: { item: FAQItem; isOpen: boolean; toggle: () => void }) {
  return (
    <div style={{
      border: '1px solid var(--ia-glass-border)', borderRadius: 'var(--ia-radius-md)', marginBottom: 8,
      background: isOpen ? 'rgba(124,92,252,0.05)' : 'var(--ia-glass-bg)', transition: 'background 0.3s',
    }}>
      <button onClick={toggle} style={{
        width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '18px 22px', background: 'none', border: 'none', cursor: 'pointer', gap: 16, textAlign: 'left',
      }}>
        <span style={{ fontFamily: 'var(--ia-font-body)', fontSize: 15, fontWeight: 500, color: 'var(--ia-text-primary)' }}>{item.q}</span>
        <div style={{
          width: 24, height: 24, borderRadius: '50%', border: '1px solid var(--ia-glass-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          transform: isOpen ? 'rotate(45deg)' : 'none', background: isOpen ? 'rgba(124,92,252,0.2)' : 'transparent',
          transition: 'all 0.3s',
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <line x1="5" y1="1" x2="5" y2="9" stroke="var(--ia-text-primary)" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="1" y1="5" x2="9" y2="5" stroke="var(--ia-text-primary)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </button>
      {isOpen && (
        <div style={{ padding: '0 22px 20px', fontSize: 14, color: 'var(--ia-text-secondary)', lineHeight: 1.75 }}>
          {item.a}
        </div>
      )}
    </div>
  )
}

export default function FAQSection({ items }: { items?: FAQItem[] | null }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const faqItems = (Array.isArray(items) && items.length > 0) ? items : FALLBACK_FAQ

  return (
    <section id="faq" className="ia-section">
      <div className="ia-container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80, alignItems: 'start' }}>
          <div>
            <div className="ia-eyebrow">FAQ</div>
            <h2 className="ia-h2" style={{ marginBottom: 14 }}>Common questions</h2>
            <p style={{ fontSize: 14, color: 'var(--ia-text-secondary)', lineHeight: 1.7, marginBottom: 24 }}>
              Still have questions?{' '}
              <a href="mailto:hello@infiniagents.ai" style={{ color: 'var(--ia-accent)', textDecoration: 'none' }}>hello@infiniagents.ai</a>
            </p>
            <a href="/login" className="ia-btn ia-btn-primary ia-btn-sm">Start free trial →</a>
          </div>
          <div>
            {faqItems.map((item, i) => (
              <FAQItem key={i} item={item} isOpen={openIdx === i} toggle={() => setOpenIdx(openIdx === i ? null : i)}/>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){#faq .ia-container>div{grid-template-columns:1fr!important;gap:36px!important}}`}</style>
    </section>
  )
}
