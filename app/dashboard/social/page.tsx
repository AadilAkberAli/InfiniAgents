// app/dashboard/social/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getAgentConfigs, getUserCampaigns } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DepartmentPage from '@/components/dashboard/DepartmentPage'

export const metadata = { title: 'Social AI' }

const SOCIAL_CONFIG = {
  slug: 'social', name: 'Social AI', symbol: '◎', color: '#00E5CC',
  description: 'Plans, writes, schedules, and publishes across LinkedIn, X, Instagram and more. Monitors engagement weekly.',
  capabilities: [
    { label: 'Multi-platform scheduling', description: 'Auto-posts to LinkedIn, X, Instagram, Facebook on your schedule' },
    { label: 'Engagement monitoring', description: 'Tracks likes, comments, shares and surfaces top performers' },
    { label: 'Trend tracking', description: 'Identifies trending topics in your industry for timely posts' },
    { label: 'Weekly performance digest', description: 'Summary of top posts, reach, and follower growth every Monday' },
  ],
  configFields: [
    { key: 'platforms', label: 'Active platforms', type: 'textarea' as const, placeholder: 'LinkedIn, X (Twitter), Instagram' },
    { key: 'posts_per_platform', label: 'Posts per platform per week', type: 'select' as const, options: ['3','5','7','10','14','Daily','2x Daily'] },
    { key: 'posting_times', label: 'Preferred posting times', type: 'text' as const, placeholder: 'e.g. 9am, 12pm, 5pm GMT' },
    { key: 'hashtag_strategy', label: 'Hashtag strategy', type: 'textarea' as const, placeholder: 'e.g. 3-5 niche hashtags per post, no trending hashtags' },
    { key: 'engagement_goals', label: 'Goals', type: 'textarea' as const, placeholder: 'e.g. Grow LinkedIn followers, generate demo requests from X' },
  ],
}

export default async function SocialPage() {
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
      <DepartmentPage config={SOCIAL_CONFIG} agentConfig={configs.find(c => c.department === 'social') ?? null} campaigns={campaigns.filter(c => c.department === 'social')}/>
    </DashboardShell>
  )
}
