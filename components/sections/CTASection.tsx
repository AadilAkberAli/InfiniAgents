// components/sections/CTASection.tsx
import Link from 'next/link'

export default function CTASection() {
  return (
    <section style={{ padding:'var(--ia-space-9) 0' }}>
      <div className="ia-container">
        <div style={{ position:'relative',overflow:'hidden',borderRadius:'var(--ia-radius-xl)',padding:'76px 56px',textAlign:'center',background:'linear-gradient(135deg,rgba(124,92,252,0.14) 0%,rgba(0,229,204,0.07) 100%)',border:'1px solid rgba(124,92,252,0.24)' }}>
          <div aria-hidden style={{ position:'absolute',top:-80,left:'50%',transform:'translateX(-50%)',width:400,height:200,background:'rgba(124,92,252,0.22)',filter:'blur(80px)',borderRadius:'50%',pointerEvents:'none' }}/>
          <div aria-hidden style={{ position:'absolute',bottom:-40,right:'20%',width:200,height:150,background:'rgba(0,229,204,0.14)',filter:'blur(60px)',borderRadius:'50%',pointerEvents:'none' }}/>
          <div aria-hidden style={{ position:'absolute',top:0,left:60,right:60,height:1,background:'linear-gradient(90deg,transparent,rgba(124,92,252,0.6),rgba(0,229,204,0.4),transparent)' }}/>
          <div style={{ position:'relative',zIndex:1 }}>
            <div className="ia-eyebrow" style={{ justifyContent:'center' }}>Get started today</div>
            <h2 className="ia-h2" style={{ marginBottom:14,maxWidth:640,margin:'0 auto 14px' }}>
              Try it free for<br/><span className="ia-gradient-text">your own company</span>
            </h2>
            <p className="ia-lead" style={{ margin:'0 auto 32px',fontSize:15 }}>14 days free. All 7 departments. No credit card. If it doesn't replace three full-time hires, we'll refund you.</p>
            <div style={{ display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap' }}>
              <Link href="/login" className="ia-btn ia-btn-primary ia-btn-lg">Start your free trial →</Link>
              <a href="mailto:hello@infiniagents.ai" className="ia-btn ia-btn-ghost ia-btn-lg" style={{ borderColor:'rgba(124,92,252,0.4)' }}>Book a live demo</a>
            </div>
            <div style={{ marginTop:28,display:'flex',justifyContent:'center',gap:28,flexWrap:'wrap' }}>
              {['✦ No setup fees','✦ Cancel anytime','✦ GDPR compliant','✦ 99.9% uptime SLA'].map(t => (
                <span key={t} style={{ fontSize:13,color:'var(--ia-text-muted)' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
