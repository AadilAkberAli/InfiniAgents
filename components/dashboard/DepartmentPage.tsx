// components/dashboard/DepartmentPage.tsx
// Reusable template — each department page uses this with its own config
'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from '@/styles/dashboard.module.css'
import type { AgentConfig, Campaign } from '@/types/database'

export interface DeptConfig {
  slug:        string
  name:        string
  symbol:      string
  color:       string
  description: string
  capabilities: { label: string; description: string }[]
  configFields: { key: string; label: string; type: 'text' | 'select' | 'textarea' | 'number'; placeholder?: string; options?: string[] }[]
}

export default function DepartmentPage({
  config,
  agentConfig,
  campaigns,
}: {
  config:      DeptConfig
  agentConfig: AgentConfig | null
  campaigns:   Campaign[]
}) {
  const [saving, setSaving]   = useState(false)
  const [saved, setSaved]     = useState(false)
  const [isActive, setIsActive] = useState(agentConfig?.is_active ?? false)
  const [formConfig, setFormConfig] = useState<Record<string, string>>(
    (agentConfig?.config as Record<string, string>) ?? {}
  )

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await fetch('/api/user/subscription', { method: 'GET' }) // just to trigger session
    // In production: POST /api/user/agent-config
    await new Promise(r => setTimeout(r, 800)) // simulate save
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  async function toggleActive() {
    const next = !isActive
    setIsActive(next)
    // POST /api/user/agent-config with is_active: next
  }

  return (
    <div style={{ maxWidth: 880 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28, gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: `${config.color}20`, border: `1px solid ${config.color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: config.color, flexShrink: 0 }}>
            {config.symbol}
          </div>
          <div>
            <h1 className="ia-h3">{config.name}</h1>
            <p style={{ fontSize: 13, color: 'var(--ia-text-secondary)', marginTop: 3 }}>{config.description}</p>
          </div>
        </div>

        {/* Active toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, color: 'var(--ia-text-secondary)' }}>{isActive ? 'Active' : 'Inactive'}</span>
          <div
            onClick={toggleActive}
            style={{
              width: 44, height: 24, borderRadius: 12, cursor: 'pointer', position: 'relative', transition: 'background 0.25s',
              background: isActive ? config.color : 'rgba(255,255,255,0.1)',
            }}
          >
            <div style={{
              position: 'absolute', top: 3, width: 18, height: 18, borderRadius: '50%', background: '#fff',
              transition: 'left 0.25s', left: isActive ? 23 : 3,
              boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
            }}/>
          </div>
        </div>
      </div>

      {/* Capabilities */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12, marginBottom: 28 }}>
        {config.capabilities.map(cap => (
          <div key={cap.label} style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: config.color, flexShrink: 0, marginTop: 5 }}/>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{cap.label}</div>
              <div style={{ fontSize: 12, color: 'var(--ia-text-muted)' }}>{cap.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Config form */}
      <div style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 16, padding: '24px 24px', marginBottom: 24 }}>
        <h2 className="ia-h4" style={{ marginBottom: 18 }}>Department Configuration</h2>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {config.configFields.map(field => (
            <div key={field.key}>
              <label className="ia-label">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea className="ia-input" rows={3} placeholder={field.placeholder} style={{ resize: 'vertical' }}
                  value={formConfig[field.key] ?? ''} onChange={e => setFormConfig(c => ({ ...c, [field.key]: e.target.value }))}/>
              ) : field.type === 'select' ? (
                <select className="ia-input" style={{ cursor: 'pointer' }}
                  value={formConfig[field.key] ?? ''} onChange={e => setFormConfig(c => ({ ...c, [field.key]: e.target.value }))}>
                  <option value="">Select…</option>
                  {field.options?.map(o => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input className="ia-input" type={field.type} placeholder={field.placeholder}
                  value={formConfig[field.key] ?? ''} onChange={e => setFormConfig(c => ({ ...c, [field.key]: e.target.value }))}/>
              )}
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
            <button type="submit" disabled={saving} className="ia-btn ia-btn-primary ia-btn-sm" style={{ opacity: saving ? 0.7 : 1 }}>
              {saving ? 'Saving…' : 'Save configuration'}
            </button>
            {saved && <span style={{ fontSize: 13, color: '#34D399' }}>✓ Configuration saved</span>}
          </div>
        </form>
      </div>

      {/* Campaigns */}
      {campaigns.length > 0 && (
        <div className={styles.activityFeed}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <h2 className="ia-h4">Recent Campaigns</h2>
          </div>
          {campaigns.slice(0, 6).map(c => (
            <div key={c.id} className={styles.activityItem}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: config.color, flexShrink: 0, marginTop: 4 }}/>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</span>
              </div>
              <span style={{
                fontSize: 11, padding: '3px 9px', borderRadius: 20,
                background: c.status === 'active' ? 'rgba(0,229,204,0.1)' : 'rgba(255,255,255,0.05)',
                color: c.status === 'active' ? '#00E5CC' : 'var(--ia-text-muted)',
                border: `1px solid ${c.status === 'active' ? 'rgba(0,229,204,0.2)' : 'transparent'}`,
              }}>{c.status}</span>
            </div>
          ))}
        </div>
      )}

      {campaigns.length === 0 && isActive && (
        <div style={{ textAlign: 'center', padding: '32px', background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 14 }}>
          <p style={{ fontSize: 14, color: 'var(--ia-text-secondary)', marginBottom: 10 }}>No campaigns yet. Save your configuration to activate this department.</p>
        </div>
      )}
    </div>
  )
}
