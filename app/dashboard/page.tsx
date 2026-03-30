// app/dashboard/page.tsx
// Protected — server-side auth check redirects unauthenticated users

import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import {
  getUserSubscription,
  getUserProjects,
  getUserCampaigns,
  getAgentConfigs,
  getMonthlyUsage,
} from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DashboardOverview from '@/components/dashboard/DashboardOverview'

export const metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) redirect('/login')

  // Fetch all dashboard data in parallel
  const [subscription, projects, campaigns, agentConfigs, usage] = await Promise.all([
    getUserSubscription(session.user.id),
    getUserProjects(session.user.id),
    getUserCampaigns(session.user.id),
    getAgentConfigs(session.user.id),
    getMonthlyUsage(session.user.id),
  ])

  return (
    <DashboardShell user={session.user} subscription={subscription}>
      <DashboardOverview
        user={session.user}
        subscription={subscription}
        projects={projects}
        campaigns={campaigns}
        agentConfigs={agentConfigs}
        usage={usage}
      />
    </DashboardShell>
  )
}
