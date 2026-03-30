// app/dashboard/master/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getAgentConfigs, getUserCampaigns, getMonthlyUsage } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DepartmentPage from '@/components/dashboard/DepartmentPage'

export const metadata = { title: 'Master AI' }

const MASTER_CONFIG = {
  slug: 'master', name: 'Master AI', symbol: '⬡', color: '#7C5CFC',
  description: 'The central orchestrator. Coordinates all departments, resolves conflicts, and delivers weekly company health reports.',
  capabilities: [
    { label: 'Cross-department orchestration', description: 'Assigns tasks across Content, Social, Email, Media, Compliance, and Analytics' },
    { label: 'Weekly strategy briefs', description: 'Auto-generates a company health report every Monday morning' },
    { label: 'Human escalation logic', description: 'Routes only decisions that genuinely need a human to your inbox' },
    { label: 'Performance monitoring', description: 'Tracks all department outputs and flags underperformance' },
  ],
  configFields: [
    { key: 'strategy_goals', label: 'Top 3 company goals (this quarter)', type: 'textarea' as const, placeholder: 'e.g. Reach £500k ARR, grow email list to 10k, launch in US market' },
    { key: 'escalation_email', label: 'Escalation email (for human decisions)', type: 'text' as const, placeholder: 'ceo@yourcompany.com' },
    { key: 'report_cadence', label: 'Strategy report cadence', type: 'select' as const, options: ['Weekly (Monday)', 'Bi-weekly', 'Monthly'] },
    { key: 'priority_departments', label: 'Priority departments this quarter', type: 'text' as const, placeholder: 'e.g. Content, Email & Lead' },
    { key: 'blackout_periods', label: 'Blackout periods (no publishing)', type: 'text' as const, placeholder: 'e.g. December 23–Jan 2, bank holidays' },
  ],
}

export default async function MasterPage() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) redirect('/login')
  const [subscription, configs, campaigns] = await Promise.all([
    getUserSubscription(session.user.id),
    getAgentConfigs(session.user.id),
    getUserCampaigns(session.user.id),
  ])
  return (
    <DashboardShell user={session.user} subscription={subscription}>
      <DepartmentPage
        config={MASTER_CONFIG}
        agentConfig={configs.find(c => c.department === 'master') ?? null}
        campaigns={campaigns}
      />
    </DashboardShell>
  )
}
