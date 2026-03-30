// components/dashboard/ProjectsPanel.tsx
'use client'

import { useState } from 'react'
import type { UserProject } from '@/types/database'

function ProjectCard({ project, onDelete }: { project: UserProject; onDelete: (id: string) => void }) {
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    if (!confirm(`Remove "${project.name}"? This will pause all its AI departments.`)) return
    setDeleting(true)
    const res = await fetch(`/api/user/projects?id=${project.id}`, { method: 'DELETE' })
    if (res.ok) onDelete(project.id)
    else setDeleting(false)
  }

  return (
    <div style={{
      background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)',
      borderRadius: 14, padding: '20px 22px', position: 'relative',
      transition: 'border-color 0.2s',
    }}>
      {project.is_default && (
        <div style={{
          position: 'absolute', top: 14, right: 14,
          fontSize: 10, fontWeight: 600, padding: '3px 10px', borderRadius: 20,
          background: 'rgba(124,92,252,0.15)', color: '#A78BFF', border: '1px solid rgba(124,92,252,0.25)',
        }}>Default</div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 11,
          background: 'linear-gradient(135deg, rgba(124,92,252,0.3), rgba(0,229,204,0.2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--ia-font-display)', fontSize: 18, fontWeight: 700,
        }}>{project.name[0].toUpperCase()}</div>
        <div>
          <div style={{ fontFamily: 'var(--ia-font-display)', fontSize: 15, fontWeight: 600 }}>{project.name}</div>
          {project.industry && <div style={{ fontSize: 12, color: 'var(--ia-text-muted)' }}>{project.industry}</div>}
        </div>
      </div>
      {project.description && (
        <p style={{ fontSize: 13, color: 'var(--ia-text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
          {project.description}
        </p>
      )}
      {project.website_url && (
        <a href={project.website_url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'var(--ia-accent)', textDecoration: 'none' }}>
          {project.website_url.replace(/^https?:\/\//, '')} ↗
        </a>
      )}
      <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: 8 }}>
        <button
          onClick={handleDelete}
          disabled={deleting || project.is_default}
          style={{
            background: 'transparent', border: '1px solid rgba(239,68,68,0.25)',
            color: project.is_default ? 'var(--ia-text-muted)' : '#F87171',
            padding: '6px 14px', borderRadius: 8, fontSize: 12, cursor: project.is_default ? 'default' : 'pointer',
            opacity: deleting ? 0.6 : 1,
          }}
          title={project.is_default ? 'Cannot remove default project' : 'Remove project'}
        >
          {deleting ? 'Removing…' : 'Remove'}
        </button>
      </div>
    </div>
  )
}

function AddProjectForm({ onAdd }: { onAdd: (p: UserProject) => void }) {
  const [open, setOpen]     = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm]     = useState({ name: '', description: '', website_url: '', industry: '' })
  const [error, setError]   = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) { setError('Project name is required'); return }
    setLoading(true); setError(null)
    const res = await fetch('/api/user/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const { project, error: apiErr } = await res.json()
    setLoading(false)
    if (apiErr) { setError(apiErr); return }
    onAdd(project)
    setOpen(false)
    setForm({ name: '', description: '', website_url: '', industry: '' })
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} style={{
        width: '100%', padding: '32px', background: 'var(--ia-glass-bg)',
        border: '1px dashed var(--ia-glass-border)', borderRadius: 14,
        color: 'var(--ia-text-muted)', fontSize: 14, cursor: 'pointer',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        transition: 'all 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,92,252,0.4)'; e.currentTarget.style.color = 'var(--ia-accent-light)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--ia-glass-border)'; e.currentTarget.style.color = 'var(--ia-text-muted)' }}
      >
        <span style={{ fontSize: 24 }}>+</span>
        <span>Add new project</span>
      </button>
    )
  }

  return (
    <div style={{ background: 'var(--ia-glass-bg)', border: '1px solid rgba(124,92,252,0.3)', borderRadius: 14, padding: '24px 22px' }}>
      <h3 className="ia-h4" style={{ marginBottom: 18 }}>New Project</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label className="ia-label">Project / Company name *</label>
          <input className="ia-input" placeholder="Acme Corp" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required/>
        </div>
        <div>
          <label className="ia-label">Industry</label>
          <select className="ia-input" value={form.industry} onChange={e => setForm(f => ({ ...f, industry: e.target.value }))} style={{ cursor: 'pointer' }}>
            <option value="">Select industry</option>
            {['SaaS / Software','E-commerce','Agency','Healthcare','Finance / Legal','Media / Creator','Real Estate','Education','Other'].map(i => <option key={i}>{i}</option>)}
          </select>
        </div>
        <div>
          <label className="ia-label">Website URL</label>
          <input className="ia-input" type="url" placeholder="https://acmecorp.com" value={form.website_url} onChange={e => setForm(f => ({ ...f, website_url: e.target.value }))}/>
        </div>
        <div>
          <label className="ia-label">Description</label>
          <textarea className="ia-input" rows={3} placeholder="Briefly describe this project…" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} style={{ resize: 'vertical' }}/>
        </div>
        {error && <p style={{ fontSize: 12, color: '#F87171' }}>{error}</p>}
        <div style={{ display: 'flex', gap: 10 }}>
          <button type="submit" disabled={loading} className="ia-btn ia-btn-primary ia-btn-sm" style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Creating…' : 'Create project'}
          </button>
          <button type="button" onClick={() => setOpen(false)} className="ia-btn ia-btn-ghost ia-btn-sm">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default function ProjectsPanel({ initialProjects }: { initialProjects: UserProject[] }) {
  const [projects, setProjects] = useState<UserProject[]>(initialProjects)

  function handleAdd(project: UserProject) { setProjects(ps => [project, ...ps]) }
  function handleDelete(id: string) { setProjects(ps => ps.filter(p => p.id !== id)) }

  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="ia-h3" style={{ marginBottom: 4 }}>Projects</h1>
        <p style={{ fontSize: 14, color: 'var(--ia-text-secondary)' }}>
          Each project gets its own AI departments, brand profile, and campaigns.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
        {projects.map(p => (
          <ProjectCard key={p.id} project={p} onDelete={handleDelete}/>
        ))}
        <AddProjectForm onAdd={handleAdd}/>
      </div>

      <style>{`@media(max-width:640px){.ia-container>div{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}
