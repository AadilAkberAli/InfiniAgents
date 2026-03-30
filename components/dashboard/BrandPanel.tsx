// components/dashboard/BrandPanel.tsx
'use client'

import { useState } from 'react'
import type { BrandProfile, UserProject } from '@/types/database'

const TONE_OPTIONS = ['Professional','Friendly','Bold','Playful','Authoritative','Empathetic','Conversational','Witty','Educational','Inspirational']
const PILLAR_EXAMPLES = ['Thought Leadership','Product Updates','Customer Stories','Industry News','How-To Guides','Behind the Scenes','Case Studies','Community']

export default function BrandPanel({
  initialProfile, projects, defaultProjectId,
}: {
  initialProfile: BrandProfile | null
  projects: UserProject[]
  defaultProjectId: string | null
}) {
  const [projectId, setProjectId]   = useState(defaultProjectId ?? projects[0]?.id ?? '')
  const [saving, setSaving]         = useState(false)
  const [saved, setSaved]           = useState(false)
  const [error, setError]           = useState<string | null>(null)

  const [form, setForm] = useState({
    brand_name:       initialProfile?.brand_name ?? '',
    tagline:          initialProfile?.tagline ?? '',
    target_audience:  initialProfile?.target_audience ?? '',
    writing_style:    initialProfile?.writing_style ?? '',
    additional_notes: initialProfile?.additional_notes ?? '',
    tone_of_voice:    (initialProfile?.tone_of_voice ?? []) as string[],
    content_pillars:  (initialProfile?.content_pillars ?? []) as string[],
    brand_values:     (initialProfile?.brand_values ?? []) as string[],
  })

  function toggleItem(field: 'tone_of_voice' | 'content_pillars', item: string) {
    setForm(f => ({
      ...f,
      [field]: f[field].includes(item) ? f[field].filter(x => x !== item) : [...f[field], item],
    }))
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true); setError(null); setSaved(false)
    const res = await fetch('/api/user/brand-profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project_id: projectId, ...form }),
    })
    setSaving(false)
    if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000) }
    else { const d = await res.json(); setError(d.error ?? 'Save failed') }
  }

  const chipStyle = (active: boolean, color = '#7C5CFC') => ({
    display: 'inline-flex', alignItems: 'center', gap: 5,
    padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 500,
    cursor: 'pointer', transition: 'all 0.15s',
    background: active ? `${color}20` : 'rgba(255,255,255,0.04)',
    border: `1px solid ${active ? `${color}50` : 'rgba(255,255,255,0.08)'}`,
    color: active ? color : 'var(--ia-text-secondary)',
  } as React.CSSProperties)

  return (
    <div style={{ maxWidth: 780 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="ia-h3" style={{ marginBottom: 4 }}>Brand Profile</h1>
        <p style={{ fontSize: 14, color: 'var(--ia-text-secondary)' }}>
          Your brand voice is shared with all AI departments so they write and speak consistently.
        </p>
      </div>

      {/* Project selector */}
      {projects.length > 1 && (
        <div style={{ marginBottom: 22 }}>
          <label className="ia-label">Project</label>
          <select className="ia-input" value={projectId} onChange={e => setProjectId(e.target.value)} style={{ maxWidth: 300, cursor: 'pointer' }}>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Identity */}
        <div style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 14, padding: '22px 22px' }}>
          <h3 className="ia-h4" style={{ marginBottom: 16 }}>Brand Identity</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label className="ia-label">Brand Name</label>
              <input className="ia-input" placeholder="Acme Corp" value={form.brand_name} onChange={e => setForm(f => ({ ...f, brand_name: e.target.value }))}/>
            </div>
            <div>
              <label className="ia-label">Tagline / Slogan</label>
              <input className="ia-input" placeholder="Make work effortless" value={form.tagline} onChange={e => setForm(f => ({ ...f, tagline: e.target.value }))}/>
            </div>
            <div style={{ gridColumn: '1/-1' }}>
              <label className="ia-label">Target Audience</label>
              <input className="ia-input" placeholder="e.g. B2B SaaS founders, Series A startups, 10–50 employees" value={form.target_audience} onChange={e => setForm(f => ({ ...f, target_audience: e.target.value }))}/>
            </div>
          </div>
        </div>

        {/* Tone of voice */}
        <div style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 14, padding: '22px 22px' }}>
          <h3 className="ia-h4" style={{ marginBottom: 6 }}>Tone of Voice</h3>
          <p style={{ fontSize: 13, color: 'var(--ia-text-muted)', marginBottom: 14 }}>Pick up to 4 that best describe your brand.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TONE_OPTIONS.map(t => (
              <button key={t} type="button" onClick={() => toggleItem('tone_of_voice', t)} style={chipStyle(form.tone_of_voice.includes(t), '#7C5CFC')}>
                {form.tone_of_voice.includes(t) && '✓ '}{t}
              </button>
            ))}
          </div>
        </div>

        {/* Content pillars */}
        <div style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 14, padding: '22px 22px' }}>
          <h3 className="ia-h4" style={{ marginBottom: 6 }}>Content Pillars</h3>
          <p style={{ fontSize: 13, color: 'var(--ia-text-muted)', marginBottom: 14 }}>What topics should your AI departments create content about?</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PILLAR_EXAMPLES.map(p => (
              <button key={p} type="button" onClick={() => toggleItem('content_pillars', p)} style={chipStyle(form.content_pillars.includes(p), '#00E5CC')}>
                {form.content_pillars.includes(p) && '✓ '}{p}
              </button>
            ))}
          </div>
        </div>

        {/* Writing style */}
        <div style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 14, padding: '22px 22px' }}>
          <h3 className="ia-h4" style={{ marginBottom: 14 }}>Writing Style Guide</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label className="ia-label">Writing Style Description</label>
              <textarea className="ia-input" rows={3} value={form.writing_style} onChange={e => setForm(f => ({ ...f, writing_style: e.target.value }))}
                placeholder="e.g. We write short paragraphs. Use contractions. Be direct. No corporate jargon. Use data to back claims. Oxford comma always." style={{ resize: 'vertical' }}/>
            </div>
            <div>
              <label className="ia-label">Additional Notes for AI Departments</label>
              <textarea className="ia-input" rows={4} value={form.additional_notes} onChange={e => setForm(f => ({ ...f, additional_notes: e.target.value }))}
                placeholder="e.g. Never mention competitors by name. Always end emails with 'Cheers'. Our product is called InfiniAgents (one word). We target UK English spelling." style={{ resize: 'vertical' }}/>
            </div>
          </div>
        </div>

        {error && <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#F87171', fontSize: 13 }}>{error}</div>}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button type="submit" disabled={saving} className="ia-btn ia-btn-primary" style={{ opacity: saving ? 0.7 : 1 }}>
            {saving ? 'Saving…' : 'Save brand profile'}
          </button>
          {saved && <span style={{ fontSize: 13, color: '#34D399', display: 'flex', alignItems: 'center', gap: 5 }}>✓ Saved successfully</span>}
        </div>
      </form>
    </div>
  )
}
