// components/dashboard/DashboardShell.tsx
'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import styles from '@/styles/dashboard.module.css'
import type { SubscriptionWithPlan } from '@/types/database'
import type { User } from '@supabase/supabase-js'

const DEPT_COLORS: Record<string, string> = {
  master: '#7C5CFC', content: '#A78BFF', media: '#FF6B9D',
  social: '#00E5CC', email_lead: '#FFB547', compliance: '#34D399', analytics: '#60A5FA',
}

const NAV_ITEMS = [
  { label: 'Overview',      href: '/dashboard',            icon: '⊞' },
  { label: 'Master AI',     href: '/dashboard/master',     icon: '⬡', dept: 'master' },
  { label: 'Content AI',    href: '/dashboard/content',    icon: '✦', dept: 'content' },
  { label: 'Media AI',      href: '/dashboard/media',      icon: '◈', dept: 'media' },
  { label: 'Social AI',     href: '/dashboard/social',     icon: '◎', dept: 'social' },
  { label: 'Email & Lead',  href: '/dashboard/email-lead', icon: '⬖', dept: 'email_lead' },
  { label: 'Compliance',    href: '/dashboard/compliance', icon: '⬡', dept: 'compliance' },
  { label: 'Analytics',     href: '/dashboard/analytics',  icon: '◉', dept: 'analytics' },
]

const BOTTOM_NAV = [
  { label: 'Brand Profile', href: '/dashboard/brand' },
  { label: 'Projects',      href: '/dashboard/projects' },
  { label: 'Team',          href: '/dashboard/team' },
  { label: 'Settings',      href: '/dashboard/settings' },
  { label: 'Billing',       href: '/dashboard/billing' },
]

export default function DashboardShell({
  user, subscription, children,
}: {
  user: User
  subscription: SubscriptionWithPlan | null
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router   = useRouter()
  const supabase = createClient()
  const planName = subscription?.plan?.name ?? 'Free Trial'

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  const initials = (user.email ?? 'U')[0].toUpperCase()

  return (
    <div className={styles.layout}>
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.sidebarLogo}>
          <div className={styles.sidebarLogoMark}>
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="9" cy="9" r="2.5" fill="white"/>
            </svg>
          </div>
          <span className={styles.sidebarBrand}>
            infini<span style={{ color: '#7C5CFC' }}>agents</span>
          </span>
        </Link>

        <div className={styles.sidebarSection}>
          <div className={styles.sidebarLabel}>Departments</div>
          {NAV_ITEMS.map(item => {
            const isActive = pathname === item.href
            const color = item.dept ? DEPT_COLORS[item.dept] : '#7C5CFC'
            return (
              <Link key={item.href} href={item.href}
                className={`${styles.sidebarLink} ${isActive ? styles.active : ''}`}
              >
                <span className={styles.sidebarLinkDot} style={{ background: isActive ? color : 'rgba(255,255,255,0.2)' }}/>
                <span>{item.label}</span>
                {isActive && (
                  <span style={{ marginLeft: 'auto', width: 5, height: 5, borderRadius: '50%', background: '#00E5CC', boxShadow: '0 0 6px #00E5CC' }}/>
                )}
              </Link>
            )
          })}
        </div>

        <div className={styles.sidebarSection}>
          <div className={styles.sidebarLabel}>Account</div>
          {BOTTOM_NAV.map(item => (
            <Link key={item.href} href={item.href}
              className={`${styles.sidebarLink} ${pathname === item.href ? styles.active : ''}`}
            >
              <span className={styles.sidebarLinkDot} style={{ background: 'rgba(255,255,255,0.2)' }}/>
              {item.label}
            </Link>
          ))}
        </div>

        <div className={styles.sidebarBottom}>
          {/* Plan badge */}
          <div style={{ marginBottom: 12 }}>
            <span className={styles.planBadge}>{planName}</span>
          </div>
          {/* User info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 6px' }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #7C5CFC, #00E5CC)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 600, flexShrink: 0,
            }}>{initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ia-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.email}
              </div>
            </div>
            <button onClick={signOut} title="Sign out" style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--ia-text-muted)', fontSize: 16, padding: 4,
              display: 'flex', alignItems: 'center',
            }}>↩</button>
          </div>
        </div>
      </aside>

      {/* ── Main ────────────────────────────────────────────── */}
      <div className={styles.main}>
        {/* Topbar */}
        <div className={styles.topbar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--ia-text-secondary)' }}>
              {NAV_ITEMS.find(n => n.href === pathname)?.label ?? 'Dashboard'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="ia-status-dot ia-status-dot-pulse"/>
              <span style={{ fontSize: 12, color: 'var(--ia-text-muted)' }}>All agents running</span>
            </div>
            <Link href="/pricing" className="ia-btn ia-btn-ghost ia-btn-sm">Upgrade plan</Link>
          </div>
        </div>

        <div className={styles.pageContent}>{children}</div>
      </div>
    </div>
  )
}
