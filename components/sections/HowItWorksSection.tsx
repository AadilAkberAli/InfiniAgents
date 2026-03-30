// components/sections/HowItWorksSection.tsx
export default function HowItWorksSection() {
  const steps = [
    { n:'01', title:'Connect your stack', desc:'Link Notion, Slack, HubSpot, WordPress, and 80+ other tools in minutes using pre-built integrations. No engineers needed.', color:'#7C5CFC' },
    { n:'02', title:'Brief your departments', desc:'Tell each AI department your goals, tone, and audience in plain language. Master AI distributes context automatically.', color:'#00E5CC' },
    { n:'03', title:'Watch them run', desc:'Departments start immediately — creating content, publishing posts, nurturing leads, generating reports — no daily input required.', color:'#A78BFF' },
    { n:'04', title:'Review, refine, scale', desc:'Check in weekly (or less). Approve what matters, adjust strategy when you want. Add departments as your company grows.', color:'#FFB547' },
  ]

  return (
    <section id="how-it-works" className="ia-section" style={{ background:'linear-gradient(180deg,transparent,rgba(124,92,252,0.04) 50%,transparent)' }}>
      <div className="ia-container">
        <div style={{ textAlign:'center',marginBottom:64 }}>
          <div className="ia-eyebrow">Simple by design</div>
          <h2 className="ia-h2" style={{ marginBottom:14 }}>Up and running in a day</h2>
          <p className="ia-lead" style={{ margin:'0 auto' }}>No technical setup. No hiring. No training. Integrates with what you already use.</p>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:2,position:'relative' }}>
          <div aria-hidden style={{ position:'absolute',top:40,left:'12.5%',right:'12.5%',height:1,background:'linear-gradient(90deg,rgba(124,92,252,0.3),rgba(0,229,204,0.3))',zIndex:0 }}/>
          {steps.map(s => (
            <div key={s.n} style={{ position:'relative',zIndex:1 }}>
              <div style={{ display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center',padding:'0 10px' }}>
                <div style={{ width:80,height:80,borderRadius:'50%',background:`${s.color}18`,border:`1px solid ${s.color}40`,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:22,position:'relative' }}>
                  <div aria-hidden style={{ position:'absolute',inset:-1,borderRadius:'50%',background:`radial-gradient(circle at center,${s.color}20,transparent 70%)`,filter:'blur(8px)' }}/>
                  <span style={{ fontFamily:'var(--ia-font-display)',fontSize:20,fontWeight:800,color:s.color,position:'relative' }}>{s.n}</span>
                </div>
                <h3 className="ia-h3" style={{ marginBottom:10,fontSize:16 }}>{s.title}</h3>
                <p style={{ fontSize:13,color:'var(--ia-text-secondary)',lineHeight:1.7 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop:64,padding:'26px 30px',background:'var(--ia-glass-bg)',border:'1px solid var(--ia-glass-border)',borderRadius:'var(--ia-radius-lg)',display:'flex',alignItems:'center',gap:14,flexWrap:'wrap',justifyContent:'center' }}>
          <span style={{ fontSize:12,color:'var(--ia-text-muted)',marginRight:6,whiteSpace:'nowrap' }}>Works with your tools:</span>
          {['Notion','Slack','HubSpot','WordPress','Mailchimp','LinkedIn','Shopify','Google Analytics','Airtable','Zapier'].map(t => (
            <span key={t} style={{ fontSize:13,fontWeight:500,color:'var(--ia-text-secondary)',padding:'5px 14px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:20 }}>{t}</span>
          ))}
          <span style={{ fontSize:13,color:'var(--ia-text-muted)' }}>+ 70 more</span>
        </div>
      </div>
      <style>{`@media(max-width:768px){#how-it-works .ia-container>div:nth-child(2){grid-template-columns:1fr 1fr!important}}@media(max-width:480px){#how-it-works .ia-container>div:nth-child(2){grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
