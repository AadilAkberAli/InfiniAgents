// components/dashboard/DashboardOverview.tsx
import Link from 'next/link'
import styles from '@/styles/dashboard.module.css'
import type { SubscriptionWithPlan, UserProject, Campaign, AgentConfig } from '@/types/database'
import type { User } from '@supabase/supabase-js'

const DEPT_META: Record<string, { name: string; color: string; symbol: string }> = {
  master:      { name: 'Master AI',     color: '#7C5CFC', symbol: '⬡' },
  content:     { name: 'Content AI',    color: '#A78BFF', symbol: '✦' },
  media:       { name: 'Media AI',      color: '#FF6B9D', symbol: '◈' },
  social:      { name: 'Social AI',     color: '#00E5CC', symbol: '◎' },
  email_lead:  { name: 'Email & Lead',  color: '#FFB547', symbol: '⬖' },
  compliance:  { name: 'Compliance AI', color: '#34D399', symbol: '⬡' },
  analytics:   { name: 'Analytics AI',  color: '#60A5FA', symbol: '◉' },
}

interface Props {
  user: User
  subscription: SubscriptionWithPlan | null
  projects: UserProject[]
  campaigns: Campaign[]
  agentConfigs: AgentConfig[]
  usage: { department: string; total: number }[]
}

export default function DashboardOverview({ user, subscription, projects, campaigns, agentConfigs, usage }: Props) {
  const plan     = subscription?.plan
  const limit    = (plan?.limits as any)?.ai_actions ?? 5000
  const totalUsed = usage.reduce((s, u) => s + u.total, 0)
  const usagePct  = limit === -1 ? 0 : Math.min(100, Math.round((totalUsed / limit) * 100))

  const activeDepts   = agentConfigs.filter(c => c.is_active).length
  const activeCampaigns = campaigns.filter(c => c.status === 'active').length

  const heroStats = [
    { label: 'AI Actions Used',     value: totalUsed.toLocaleString(), delta: '+12%', positive: true },
    { label: 'Active Departments',  value: String(activeDepts),        delta: `${activeDepts}/7`,   positive: true },
    { label: 'Live Campaigns',      value: String(activeCampaigns),    delta: '+2 this week',       positive: true },
    { label: 'Projects',            value: String(projects.length),    delta: 'Active',             positive: true },
  ]

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: 24 }}>
        <h1 className="ia-h3" style={{ marginBottom: 4 }}>
          Good morning 👋 {user.email?.split('@')[0]}
        </h1>
        <p style={{ fontSize: 14, color: 'var(--ia-text-secondary)' }}>
          Your AI departments have been running{' '}
          <span style={{ color: '#00E5CC', fontWeight: 500 }}>while you slept.</span>
        </p>
      </div>

      {/* Subscription status banner */}
      {subscription?.status === 'trialing' && (
        <div style={{
          padding: '12px 18px', borderRadius: 10, marginBottom: 20,
          background: 'rgba(255,181,71,0.1)', border: '1px solid rgba(255,181,71,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
        }}>
          <span style={{ fontSize: 13, color: '#FFB547' }}>
            You're on a free trial · Expires{' '}
            {subscription.trial_end ? new Date(subscription.trial_end).toLocaleDateString() : 'soon'}
          </span>
          <Link href="/pricing" className="ia-btn ia-btn-sm" style={{
            background: 'rgba(255,181,71,0.2)', color: '#FFB547',
            border: '1px solid rgba(255,181,71,0.4)', borderRadius: 20,
            padding: '6px 16px', fontSize: 12, textDecoration: 'none',
          }}>Upgrade now</Link>
        </div>
      )}

      {/* Stat cards */}
      <div className={styles.statsGrid}>
        {heroStats.map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statValue}>{s.value}</div>
            <div className={`${styles.statDelta} ${s.positive ? '' : styles.negative}`}>
              ↑ {s.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Usage bar */}
      {limit !== -1 && (
        <div style={{ marginBottom: 24, padding: '16px 20px', background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--ia-text-secondary)' }}>Monthly AI actions</span>
            <span style={{ fontSize: 13, color: 'var(--ia-text-primary)', fontWeight: 500 }}>
              {totalUsed.toLocaleString()} / {limit === -1 ? '∞' : limit.toLocaleString()}
            </span>
          </div>
          <div className={styles.usageBar}>
            <div className={styles.usageBarFill} style={{ width: `${usagePct}%` }}/>
          </div>
          {usagePct > 80 && (
            <p style={{ fontSize: 12, color: '#FFB547', marginTop: 6 }}>
              You're at {usagePct}% of your monthly limit.{' '}
              <Link href="/pricing" style={{ color: '#FFB547' }}>Upgrade to unlock more →</Link>
            </p>
          )}
        </div>
      )}

      {/* Department status grid */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 className="ia-h4">Department Status</h2>
          <span style={{ fontSize: 12, color: 'var(--ia-text-muted)' }}>
            {activeDepts} of 7 active
          </span>
        </div>
        <div className={styles.deptGrid}>
          {Object.entries(DEPT_META).map(([slug, meta]) => {
            const config    = agentConfigs.find(c => c.department === slug)
            const isActive  = config?.is_active ?? false
            const lastRun   = config?.last_run_at
            const deptUsage = usage.find(u => u.department === slug)?.total ?? 0

            return (
              <Link key={slug} href={`/dashboard/${slug.replace('_', '-')}`}
                className={`${styles.deptCard} ${!isActive ? styles.inactive : ''}`}
                style={{ textDecoration: 'none' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 9,
                    background: `${meta.color}18`, border: `1px solid ${meta.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, color: meta.color,
                  }}>{meta.symbol}</div>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 5,
                    padding: '3px 10px', borderRadius: 20,
                    background: isActive ? 'rgba(0,229,204,0.1)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${isActive ? 'rgba(0,229,204,0.2)' : 'rgba(255,255,255,0.07)'}`,
                  }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: isActive ? '#00E5CC' : 'rgba(255,255,255,0.2)' }}/>
                    <span style={{ fontSize: 11, color: isActive ? '#00E5CC' : 'var(--ia-text-muted)' }}>
                      {isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--ia-font-display)', fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{meta.name}</div>
                <div style={{ fontSize: 12, color: 'var(--ia-text-muted)' }}>
                  {deptUsage > 0 ? `${deptUsage} actions this month` : 'No activity yet'}
                </div>
                {lastRun && (
                  <div style={{ fontSize: 11, color: 'var(--ia-text-muted)', marginTop: 4 }}>
                    Last run: {new Date(lastRun).toLocaleDateString()}
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recent campaigns */}
      {campaigns.length > 0 && (
        <div className={styles.activityFeed} style={{ marginBottom: 24 }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 className="ia-h4">Recent Campaigns</h2>
            <Link href="/dashboard/campaigns" style={{ fontSize: 12, color: 'var(--ia-accent)', textDecoration: 'none' }}>View all →</Link>
          </div>
          {campaigns.slice(0, 5).map(campaign => {
            const meta = DEPT_META[campaign.department]
            return (
              <div key={campaign.id} className={styles.activityItem}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: meta?.color ?? '#7C5CFC', flexShrink: 0, marginTop: 4 }}/>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: meta?.color }}>{meta?.name}</span>
                  <span style={{ fontSize: 13, color: 'var(--ia-text-secondary)', marginLeft: 8 }}>{campaign.name}</span>
                </div>
                <span style={{
                  fontSize: 11, padding: '3px 9px', borderRadius: 20,
                  background: campaign.status === 'active' ? 'rgba(0,229,204,0.1)' : 'rgba(255,255,255,0.05)',
                  color: campaign.status === 'active' ? '#00E5CC' : 'var(--ia-text-muted)',
                  border: `1px solid ${campaign.status === 'active' ? 'rgba(0,229,204,0.2)' : 'transparent'}`,
                }}>{campaign.status}</span>
              </div>
            )
          })}
        </div>
      )}

      {/* Projects */}
      {projects.length === 0 && (
        <div style={{
          padding: '32px', textAlign: 'center',
          background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)',
          borderRadius: 12,
        }}>
          <p style={{ fontSize: 14, color: 'var(--ia-text-secondary)', marginBottom: 14 }}>
            No projects yet. Add your first company or product to get started.
          </p>
          <Link href="/dashboard/projects" className="ia-btn ia-btn-primary ia-btn-sm">
            Add your first project →
          </Link>
        </div>
      )}
    </div>
  )
}
