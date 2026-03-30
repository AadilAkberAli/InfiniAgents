// components/sections/DepartmentsSection.tsx
import Link from 'next/link'

const DEPARTMENTS = [
  { id:'master', name:'Master AI', symbol:'⬡', color:'#7C5CFC', glow:'rgba(124,92,252,0.2)', tag:'Orchestrator', desc:'Coordinates all departments, resolves conflicts, delivers weekly strategy briefs, routes human escalations.', caps:['Cross-dept orchestration','Weekly strategy briefs','Human escalation logic','Performance monitoring'], metric:{v:'100%',l:'Autonomous decisions'} },
  { id:'content', name:'Content AI', symbol:'✦', color:'#A78BFF', glow:'rgba(167,139,255,0.18)', tag:'Always writing', desc:'Researches, drafts, edits, and publishes blog posts, landing pages, and docs — on-brand and on-schedule.', caps:['Blog & article writing','SEO optimisation','Brand voice consistency','CMS publishing'], metric:{v:'40+',l:'Pieces / month'} },
  { id:'media', name:'Media AI', symbol:'◈', color:'#FF6B9D', glow:'rgba(255,107,157,0.18)', tag:'Visuals on demand', desc:'Generates images, resizes assets, writes video scripts, manages your media library.', caps:['AI image generation','Asset resizing','Video scripts','Media library'], metric:{v:'200+',l:'Assets / month'} },
  { id:'social', name:'Social AI', symbol:'◎', color:'#00E5CC', glow:'rgba(0,229,204,0.18)', tag:'Every platform', desc:'Plans, writes, schedules, and publishes across LinkedIn, X, Instagram. Monitors engagement weekly.', caps:['Multi-platform scheduling','Engagement monitoring','Trend tracking','Weekly digest'], metric:{v:'12×',l:'Avg posting frequency'} },
  { id:'email', name:'Email & Lead AI', symbol:'⬖', color:'#FFB547', glow:'rgba(255,181,71,0.18)', tag:'Pipeline on autopilot', desc:'Runs drip campaigns, scores leads, personalises outreach, books discovery calls automatically.', caps:['Drip campaign management','Lead scoring','Personalised outreach','Calendar automation'], metric:{v:'38%',l:'Avg open rate'} },
  { id:'compliance', name:'Compliance AI', symbol:'⬡', color:'#34D399', glow:'rgba(52,211,153,0.18)', tag:'Audit-ready always', desc:'Monitors regulatory changes, reviews content for compliance, flags risk, maintains policy library.', caps:['Regulatory monitoring','Content review','Risk flagging','Policy library'], metric:{v:'99%',l:'Content reviewed'} },
  { id:'analytics', name:'Analytics AI', symbol:'◉', color:'#60A5FA', glow:'rgba(96,165,250,0.18)', tag:'Data made actionable', desc:'Aggregates all tools, surfaces key KPIs, generates executive reports with clear recommendations.', caps:['Cross-tool aggregation','KPI tracking','Executive reports','Recommendations'], metric:{v:'1',l:'Report every Monday'} },
]

function DeptCard({ d, index }: { d: typeof DEPARTMENTS[0]; index: number }) {
  return (
    <div className="ia-glass" style={{ padding: 26, position: 'relative', overflow: 'hidden', animationDelay: `${index*0.07}s` }}>
      <div aria-hidden style={{ position:'absolute',top:-30,right:-30,width:120,height:120,borderRadius:'50%',background:d.glow,filter:'blur(40px)',pointerEvents:'none' }}/>
      <div aria-hidden style={{ position:'absolute',top:0,left:20,right:20,height:1,background:`linear-gradient(90deg,transparent,${d.color}55,transparent)` }}/>
      <div style={{ display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:14 }}>
        <div>
          <div style={{ width:42,height:42,borderRadius:11,background:`${d.color}18`,border:`1px solid ${d.color}30`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:19,color:d.color,marginBottom:12 }}>{d.symbol}</div>
          <h3 className="ia-h3" style={{ marginBottom:2,fontSize:18 }}>{d.name}</h3>
          <p style={{ fontSize:11.5,color:d.color,fontWeight:500 }}>{d.tag}</p>
        </div>
        <div style={{ background:`${d.color}14`,border:`1px solid ${d.color}22`,borderRadius:9,padding:'7px 11px',textAlign:'center',flexShrink:0,marginLeft:10 }}>
          <div style={{ fontFamily:'var(--ia-font-display)',fontSize:17,fontWeight:700,color:d.color }}>{d.metric.v}</div>
          <div style={{ fontSize:9,color:'var(--ia-text-muted)',maxWidth:70,lineHeight:1.3,marginTop:2 }}>{d.metric.l}</div>
        </div>
      </div>
      <p style={{ fontSize:13,color:'var(--ia-text-secondary)',lineHeight:1.65,marginBottom:16 }}>{d.desc}</p>
      <div style={{ display:'flex',flexDirection:'column',gap:5 }}>
        {d.caps.map(c => (
          <div key={c} style={{ display:'flex',alignItems:'center',gap:7 }}>
            <div style={{ width:4,height:4,borderRadius:'50%',background:d.color,flexShrink:0 }}/>
            <span style={{ fontSize:12.5,color:'var(--ia-text-secondary)' }}>{c}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop:18,paddingTop:14,borderTop:'1px solid rgba(255,255,255,0.05)',display:'flex',alignItems:'center',gap:5 }}>
        <div style={{ width:6,height:6,borderRadius:'50%',background:'#00E5CC',boxShadow:'0 0 6px #00E5CC' }}/>
        <span style={{ fontSize:11,color:'var(--ia-text-muted)' }}>Running autonomously</span>
      </div>
    </div>
  )
}

export default function DepartmentsSection() {
  const master = DEPARTMENTS[0]
  const rest   = DEPARTMENTS.slice(1)

  return (
    <section id="departments" className="ia-section">
      <div className="ia-container">
        <div style={{ textAlign:'center',marginBottom:60 }}>
          <div className="ia-eyebrow">The 7 AI Departments</div>
          <h2 className="ia-h2" style={{ marginBottom:14 }}>AI Departments in a Box</h2>
          <p className="ia-lead" style={{ margin:'0 auto' }}>Each department is a fully autonomous agent — briefed, deployed, and running. Together they cover every function a modern company needs.</p>
        </div>

        {/* Master AI — full width */}
        <div className="ia-glass" style={{ padding:'34px 38px',marginBottom:20,position:'relative',overflow:'hidden',display:'grid',gridTemplateColumns:'1fr 1fr',gap:40,alignItems:'center' }}>
          <div aria-hidden style={{ position:'absolute',top:-60,left:-60,width:300,height:300,borderRadius:'50%',background:'rgba(124,92,252,0.15)',filter:'blur(80px)',pointerEvents:'none' }}/>
          <div aria-hidden style={{ position:'absolute',top:0,left:0,right:0,height:1,background:'linear-gradient(90deg,transparent,rgba(124,92,252,0.6),transparent)' }}/>
          <div style={{ position:'relative',zIndex:1 }}>
            <div style={{ display:'flex',alignItems:'center',gap:12,marginBottom:14 }}>
              <div style={{ width:48,height:48,borderRadius:13,background:'rgba(124,92,252,0.2)',border:'1px solid rgba(124,92,252,0.4)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,color:'#7C5CFC' }}>⬡</div>
              <div>
                <span className="ia-badge" style={{ marginBottom:4,display:'inline-flex' }}>Orchestrator · Master</span>
                <h3 className="ia-h3">Master AI Department</h3>
              </div>
            </div>
            <p style={{ fontSize:14.5,color:'var(--ia-text-secondary)',lineHeight:1.7,marginBottom:18 }}>The central intelligence that coordinates all seven departments. It assigns tasks, monitors outcomes, resolves inter-department conflicts, and delivers a weekly company health report — completely autonomously.</p>
            <div style={{ display:'flex',gap:8,flexWrap:'wrap' }}>
              {['Cross-dept orchestration','Weekly strategy briefs','Human escalation logic','Performance monitoring'].map(c => (
                <span key={c} style={{ fontSize:12,color:'#A78BFF',background:'rgba(124,92,252,0.1)',border:'1px solid rgba(124,92,252,0.2)',borderRadius:20,padding:'4px 12px' }}>{c}</span>
              ))}
            </div>
          </div>
          <div style={{ position:'relative',zIndex:1,background:'rgba(0,0,0,0.3)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:13,padding:'16px 20px',fontFamily:'monospace',fontSize:12,color:'var(--ia-text-secondary)',lineHeight:1.8 }}>
            <div style={{ color:'#A78BFF',marginBottom:6 }}>// Master AI · Live Feed</div>
            {[{d:'Content AI',t:'Published 4 posts ✓'},{d:'Social AI',t:'Scheduled 18 posts ✓'},{d:'Email AI',t:'Campaign sent 2.4k ✓'},{d:'Analytics AI',t:'Weekly report ready ✓'},{d:'Compliance AI',t:'All content cleared ✓'}].map(({d,t}) => (
              <div key={d} style={{ display:'flex',justifyContent:'space-between',gap:12 }}>
                <span style={{ color:'#7C5CFC' }}>{d}</span>
                <span style={{ color:'#00E5CC' }}>{t}</span>
              </div>
            ))}
            <div style={{ marginTop:10,display:'flex',alignItems:'center',gap:6 }}>
              <div style={{ width:5,height:5,borderRadius:'50%',background:'#00E5CC',boxShadow:'0 0 6px #00E5CC' }}/>
              <span style={{ fontSize:11,color:'#00E5CC' }}>All systems nominal</span>
            </div>
          </div>
        </div>

        {/* 6 dept cards */}
        <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:18 }}>
          {rest.map((d,i) => <DeptCard key={d.id} d={d} index={i}/>)}
        </div>

        <div style={{ textAlign:'center',marginTop:52 }}>
          <Link href="/login" className="ia-btn ia-btn-primary ia-btn-lg">Deploy all 7 departments today →</Link>
          <p style={{ marginTop:12,fontSize:13,color:'var(--ia-text-muted)' }}>Bring your own tools or let InfiniAgents connect them for you.</p>
        </div>
      </div>
      <style>{`@media(max-width:1024px){#departments .ia-container>div:nth-child(2){grid-template-columns:1fr!important}#departments .ia-container>div:nth-child(3){grid-template-columns:repeat(2,1fr)!important}}@media(max-width:640px){#departments .ia-container>div:nth-child(3){grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
