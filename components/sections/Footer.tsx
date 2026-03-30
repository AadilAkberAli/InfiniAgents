// components/sections/Footer.tsx
import Link from 'next/link'

export default function Footer() {
  const cols = [
    { heading:'Product', links:[{l:'Departments',h:'/#departments'},{l:'Pricing',h:'/pricing'},{l:'Integrations',h:'#'},{l:'Changelog',h:'#'},{l:'Roadmap',h:'#'}] },
    { heading:'Company', links:[{l:'About',h:'#'},{l:'Blog',h:'#'},{l:'Careers',h:'#'},{l:'Infiniotics',h:'https://infiniotics.com'}] },
    { heading:'Legal',   links:[{l:'Privacy',h:'#'},{l:'Terms',h:'#'},{l:'Cookie Policy',h:'#'},{l:'Security',h:'#'},{l:'GDPR',h:'#'}] },
  ]

  return (
    <footer style={{ borderTop:'1px solid var(--ia-glass-border)',padding:'48px 0 28px',position:'relative',zIndex:1 }}>
      <div className="ia-container">
        <div style={{ display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:40,marginBottom:44 }}>
          <div>
            <Link href="/" style={{ textDecoration:'none',display:'inline-flex',alignItems:'center',gap:10,marginBottom:12 }}>
              <div style={{ width:32,height:32,background:'linear-gradient(135deg,#7C5CFC,#00E5CC)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center' }}>
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none"><path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="9" cy="9" r="2.5" fill="white"/></svg>
              </div>
              <span style={{ fontFamily:'var(--ia-font-display)',fontSize:17,fontWeight:700,color:'var(--ia-text-primary)' }}>
                infini<span style={{ color:'#7C5CFC' }}>agents</span>
              </span>
            </Link>
            <p style={{ fontSize:13,color:'var(--ia-text-muted)',lineHeight:1.7,maxWidth:240,marginBottom:14 }}>AI Departments in a Box. Run your entire company with autonomous AI that never sleeps.</p>
            <div style={{ display:'flex',alignItems:'center',gap:7 }}>
              <span className="ia-status-dot ia-status-dot-pulse"/>
              <span style={{ fontSize:12,color:'var(--ia-text-muted)' }}>All systems operational</span>
            </div>
          </div>
          {cols.map(col => (
            <div key={col.heading}>
              <div style={{ fontSize:10,fontWeight:600,color:'var(--ia-text-muted)',textTransform:'uppercase',letterSpacing:'0.12em',marginBottom:14 }}>{col.heading}</div>
              {col.links.map(({l,h}) => (
                <a key={l} href={h} style={{ display:'block',fontSize:13,color:'var(--ia-text-secondary)',textDecoration:'none',marginBottom:10,transition:'color 0.2s' }}
                  onMouseEnter={e=>(e.currentTarget.style.color='var(--ia-text-primary)')}
                  onMouseLeave={e=>(e.currentTarget.style.color='var(--ia-text-secondary)')}
                >{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ paddingTop:22,borderTop:'1px solid var(--ia-glass-border)',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:10 }}>
          <span style={{ fontSize:12,color:'var(--ia-text-muted)' }}>
            © 2025 InfiniAgents. A product by <a href="https://infiniotics.com" style={{ color:'var(--ia-accent)',textDecoration:'none' }}>Infiniotics</a>.
          </span>
          <span style={{ fontSize:12,color:'var(--ia-text-muted)' }}>Built with AI · Deployed with love</span>
        </div>
      </div>
      <style>{`@media(max-width:768px){footer .ia-container>div:first-child{grid-template-columns:1fr 1fr!important}}@media(max-width:480px){footer .ia-container>div:first-child{grid-template-columns:1fr!important}}`}</style>
    </footer>
  )
}
