// app/dashboard/projects/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getUserProjects } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import ProjectsPanel from '@/components/dashboard/ProjectsPanel'

export const metadata = { title: 'Projects' }

export default async function ProjectsPage() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) redirect('/login')

  const [subscription, projects] = await Promise.all([
    getUserSubscription(session.user.id),
    getUserProjects(session.user.id),
  ])

  return (
    <DashboardShell user={session.user} subscription={subscription}>
      <ProjectsPanel initialProjects={projects} />
    </DashboardShell>
  )
}
