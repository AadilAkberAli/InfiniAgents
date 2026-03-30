// components/sections/Navbar.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser] = useState<{ email?: string } | null>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      zIndex: 'var(--ia-z-nav)' as any,
      padding: scrolled ? '12px 0' : '20px 0',
      background: scrolled ? 'rgba(6,8,17,0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
    }}>
      <div className="ia-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #7C5CFC, #00E5CC)',
            borderRadius: 9,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="9" cy="9" r="2.5" fill="white"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--ia-font-display)', fontSize: 17, fontWeight: 700, color: 'var(--ia-text-primary)', letterSpacing: '-0.02em' }}>
            infini<span style={{ color: '#7C5CFC' }}>agents</span>
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {[
            { label: 'Departments', href: '/#departments' },
            { label: 'How it works', href: '/#how-it-works' },
            { label: 'Pricing', href: '/pricing' },
          ].map(({ label, href }) => (
            <Link key={href} href={href} style={{
              fontSize: 14, color: 'var(--ia-text-secondary)',
              textDecoration: 'none', transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--ia-text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--ia-text-secondary)')}
            >{label}</Link>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {user ? (
            <>
              <Link href="/dashboard" className="ia-btn ia-btn-ghost ia-btn-sm">Dashboard</Link>
              <button onClick={signOut} className="ia-btn ia-btn-sm" style={{
                background: 'transparent', border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--ia-text-muted)', cursor: 'pointer', borderRadius: 'var(--ia-radius-full)',
                padding: '9px 16px', fontSize: 13,
              }}>Sign out</button>
            </>
          ) : (
            <>
              <Link href="/login" style={{ fontSize: 14, color: 'var(--ia-text-secondary)', textDecoration: 'none' }}>Sign in</Link>
              <Link href="/login" className="ia-btn ia-btn-primary ia-btn-sm">Start free →</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
