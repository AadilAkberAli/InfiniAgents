// components/sections/HeroSection.tsx
import Link from 'next/link'

interface HeroStat { value: string; label: string }

const FALLBACK_STATS: HeroStat[] = [
  { value: '7',   label: 'AI Departments' },
  { value: '24/7', label: 'Always Running' },
  { value: '0',   label: 'Daily Management' },
  { value: '10×', label: 'Team Leverage' },
]

export default function HeroSection({ stats }: { stats?: HeroStat[] | null }) {
  const displayStats = (Array.isArray(stats) && stats.length > 0) ? stats : FALLBACK_STATS

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 0 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Mesh radial bg */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse 80% 60% at 50% -20%, rgba(124,92,252,0.22) 0%, transparent 70%),
          radial-gradient(ellipse 50% 40% at 80% 60%, rgba(0,229,204,0.1) 0%, transparent 60%)
        `,
        pointerEvents: 'none',
      }}/>
      {/* Grid */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)`,
        backgroundSize: '60px 60px',
        mask: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 0%,transparent 80%)',
        WebkitMask: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 0%,transparent 80%)',
        pointerEvents: 'none',
      }}/>

      <div className="ia-container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div className="ia-animate-fade-up" style={{ marginBottom: 28 }}>
          <span className="ia-badge">
            <span className="ia-status-dot ia-status-dot-pulse"/>
            AI Departments · Fully Autonomous · Zero Daily Management
          </span>
        </div>

        <h1 className="ia-h1 ia-animate-fade-up ia-delay-1" style={{ marginBottom: 24, maxWidth: 900, margin: '0 auto 24px' }}>
          Run your entire company<br/>
          with <span className="ia-gradient-text">autonomous AI departments.</span>
        </h1>

        <p className="ia-lead ia-animate-fade-up ia-delay-2" style={{ margin: '0 auto 36px', textAlign: 'center' }}>
          Zero daily management. InfiniAgents deploys seven intelligent departments — Content, Media, Social, Email, Compliance, Analytics, and a Master AI — that work 24/7 so you don't have to.
        </p>

        {/* Dynamic stats from Supabase */}
        <div className="ia-animate-fade-up ia-delay-3" style={{
          display: 'flex', justifyContent: 'center', gap: 40,
          margin: '36px 0 44px', flexWrap: 'wrap',
        }}>
          {displayStats.map(({ value, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--ia-font-display)', fontSize: 28, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>
                {value}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ia-text-muted)', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        <div className="ia-animate-fade-up ia-delay-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/login" className="ia-btn ia-btn-primary ia-btn-lg">
            Try it free for your company →
          </Link>
          <a href="#departments" className="ia-btn ia-btn-ghost ia-btn-lg">See all departments</a>
        </div>

        <p className="ia-animate-fade-up ia-delay-5" style={{ marginTop: 18, fontSize: 13, color: 'var(--ia-text-muted)' }}>
          No credit card required · Cancel anytime · 14-day free trial
        </p>

        {/* Mock dashboard preview */}
        <div className="ia-animate-fade-up ia-delay-5" style={{ marginTop: 72, position: 'relative', maxWidth: 900, margin: '72px auto 0' }}>
          <div aria-hidden style={{
            position: 'absolute', bottom: -40, left: '50%', transform: 'translateX(-50%)',
            width: '70%', height: 100,
            background: 'rgba(124,92,252,0.2)', filter: 'blur(60px)', borderRadius: '50%',
          }}/>
          <div style={{
            background: 'rgba(10,12,28,0.92)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 20, overflow: 'hidden',
          }}>
            {/* Window chrome */}
            <div style={{ padding: '12px 18px', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 7 }}>
              {['#FF5F57','#FFBD2E','#28C840'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }}/>)}
              <div style={{ marginLeft: 8, flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 5, padding: '4px 12px', fontSize: 11, color: 'var(--ia-text-muted)', maxWidth: 260 }}>
                app.infiniagents.ai/dashboard
              </div>
            </div>
            {/* Dashboard mini preview */}
            <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', minHeight: 260 }}>
              <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', padding: 14 }}>
                {['Master AI','Content','Media','Social','Email & Lead','Compliance','Analytics'].map((d,i) => (
                  <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 9px', borderRadius: 7, marginBottom: 2, background: i===0 ? 'rgba(124,92,252,0.18)' : 'transparent' }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: i===0 ? '#7C5CFC' : 'rgba(255,255,255,0.15)', flexShrink: 0 }}/>
                    <span style={{ fontSize: 11.5, color: i===0 ? 'var(--ia-text-primary)' : 'var(--ia-text-muted)' }}>{d}</span>
                    {i===0 && <span className="ia-status-dot" style={{ marginLeft: 'auto', width: 5, height: 5 }}/>}
                  </div>
                ))}
              </div>
              <div style={{ padding: 18 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 14 }}>
                  {[{l:'Tasks Done',v:'1,284',d:'+12%'},{l:'Posts Live',v:'47',d:'+8%'},{l:'Leads',v:'312',d:'+23%'}].map(({l,v,d}) => (
                    <div key={l} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 9, padding: '11px 13px' }}>
                      <div style={{ fontSize: 10, color: 'var(--ia-text-muted)', marginBottom: 4 }}>{l}</div>
                      <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--ia-font-display)' }}>{v}</div>
                      <div style={{ fontSize: 10, color: '#00E5CC', marginTop: 2 }}>{d} this week</div>
                    </div>
                  ))}
                </div>
                {[
                  {dept:'Content AI',msg:'Published 3 blog posts to WordPress',t:'2m'},
                  {dept:'Social AI',msg:'Scheduled 12 posts across LinkedIn, X, IG',t:'5m'},
                  {dept:'Email AI',msg:'Campaign sent 2,400 subscribers — 42% open rate',t:'18m'},
                ].map(({dept,msg,t}) => (
                  <div key={dept} style={{ display:'flex',gap:9,padding:'7px 0',borderBottom:'1px solid rgba(255,255,255,0.04)',alignItems:'flex-start' }}>
                    <div style={{ width:6,height:6,borderRadius:'50%',background:'#7C5CFC',marginTop:4,flexShrink:0 }}/>
                    <div style={{ flex:1,minWidth:0 }}>
                      <span style={{ fontSize:11,fontWeight:500,color:'#7C5CFC' }}>{dept}</span>
                      <span style={{ fontSize:11,color:'var(--ia-text-secondary)',marginLeft:6 }}>{msg}</span>
                    </div>
                    <span style={{ fontSize:10,color:'var(--ia-text-muted)',flexShrink:0 }}>{t}ago</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
