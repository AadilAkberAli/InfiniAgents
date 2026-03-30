// app/dashboard/billing/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getPricingPlans } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import BillingPanel from '@/components/dashboard/BillingPanel'

export const metadata = { title: 'Billing' }

export default async function BillingPage() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) redirect('/login')

  const [subscription, plans] = await Promise.all([
    getUserSubscription(session.user.id),
    getPricingPlans(),
  ])

  return (
    <DashboardShell user={session.user} subscription={subscription}>
      <BillingPanel subscription={subscription} plans={plans} />
    </DashboardShell>
  )
}
