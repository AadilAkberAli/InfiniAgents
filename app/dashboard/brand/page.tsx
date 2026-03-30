// app/dashboard/brand/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getUserProjects, getBrandProfile } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import BrandPanel from '@/components/dashboard/BrandPanel'

export const metadata = { title: 'Brand Profile' }

export default async function BrandPage() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) redirect('/login')

  const [subscription, projects] = await Promise.all([
    getUserSubscription(session.user.id),
    getUserProjects(session.user.id),
  ])

  const defaultProject = projects.find(p => p.is_default) ?? projects[0] ?? null
  const brandProfile = defaultProject
    ? await getBrandProfile(session.user.id, defaultProject.id)
    : null

  return (
    <DashboardShell user={session.user} subscription={subscription}>
      <BrandPanel
        initialProfile={brandProfile}
        projects={projects}
        defaultProjectId={defaultProject?.id ?? null}
      />
    </DashboardShell>
  )
}
