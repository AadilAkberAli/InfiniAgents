// app/dashboard/content/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getAgentConfigs, getUserCampaigns } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DepartmentPage from '@/components/dashboard/DepartmentPage'

export const metadata = { title: 'Content AI' }

const CONTENT_CONFIG = {
  slug: 'content', name: 'Content AI', symbol: '✦', color: '#A78BFF',
  description: 'Researches, writes, edits, and publishes content across your channels — on-brand and on-schedule.',
  capabilities: [
    { label: 'Blog & article writing', description: 'Long-form SEO-optimised posts published directly to your CMS' },
    { label: 'Landing page copy', description: 'Conversion-focused copy for product pages and campaigns' },
    { label: 'Brand voice consistency', description: 'Every piece matches your approved tone and style guide' },
    { label: 'CMS publishing', description: 'Auto-publishes to WordPress, Webflow, Notion and more' },
  ],
  configFields: [
    { key: 'posts_per_week', label: 'Posts per week', type: 'select' as const, options: ['1','2','3','5','Daily'] },
    { key: 'primary_cms', label: 'Primary CMS', type: 'select' as const, options: ['WordPress','Webflow','Notion','Ghost','Contentful','Sanity','Other'] },
    { key: 'target_keywords', label: 'Target keywords / topics', type: 'textarea' as const, placeholder: 'e.g. AI automation, SaaS productivity, no-code tools' },
    { key: 'content_goals', label: 'Content goals', type: 'textarea' as const, placeholder: 'e.g. Drive organic traffic, establish thought leadership, generate leads' },
    { key: 'average_word_count', label: 'Target word count per post', type: 'number' as const, placeholder: '1500' },
  ],
}

export default async function ContentPage() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) redirect('/login')
  const [subscription, configs, campaigns] = await Promise.all([
    getUserSubscription(session.user.id),
    getAgentConfigs(session.user.id),
    getUserCampaigns(session.user.id),
  ])
  const agentConfig = configs.find(c => c.department === 'content') ?? null
  return (
    <DashboardShell user={session.user} subscription={subscription}>
      <DepartmentPage config={CONTENT_CONFIG} agentConfig={agentConfig} campaigns={campaigns.filter(c => c.department === 'content')}/>
    </DashboardShell>
  )
}
