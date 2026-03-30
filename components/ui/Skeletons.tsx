// components/ui/Skeletons.tsx
export function PricingPlanSkeleton() {
  return (
    <section className="ia-section" id="pricing">
      <div className="ia-container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="ia-skeleton" style={{ width: 120, height: 16, margin: '0 auto 16px' }}/>
          <div className="ia-skeleton" style={{ width: 320, height: 40, margin: '0 auto 14px' }}/>
          <div className="ia-skeleton" style={{ width: 400, height: 20, margin: '0 auto' }}/>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 24, padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="ia-skeleton" style={{ width: 60, height: 14 }}/>
              <div className="ia-skeleton" style={{ width: 100, height: 44 }}/>
              <div className="ia-skeleton" style={{ width: '100%', height: 42, borderRadius: 999 }}/>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)' }}/>
              {[0,1,2,3,4].map(j => (
                <div key={j} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div className="ia-skeleton" style={{ width: 16, height: 16, borderRadius: '50%', flexShrink: 0 }}/>
                  <div className="ia-skeleton" style={{ flex: 1, height: 14 }}/>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function DashboardSkeleton() {
  return (
    <div style={{ padding: 28 }}>
      <div className="ia-skeleton" style={{ width: 200, height: 24, marginBottom: 8 }}/>
      <div className="ia-skeleton" style={{ width: 300, height: 16, marginBottom: 28 }}/>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ background: 'var(--ia-glass-bg)', border: '1px solid var(--ia-glass-border)', borderRadius: 12, padding: 20 }}>
            <div className="ia-skeleton" style={{ width: 80, height: 11, marginBottom: 10 }}/>
            <div className="ia-skeleton" style={{ width: 60, height: 28 }}/>
          </div>
        ))}
      </div>
    </div>
  )
}
