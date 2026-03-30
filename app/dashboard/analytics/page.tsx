// app/dashboard/analytics/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getAgentConfigs, getUserCampaigns } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DepartmentPage from '@/components/dashboard/DepartmentPage'
export const metadata = { title: 'Analytics AI' }
const ANALYTICS_CONFIG = {
  slug:'analytics',name:'Analytics AI',symbol:'◉',color:'#60A5FA',
  description:'Aggregates data from all connected tools, tracks KPIs, and generates executive-ready weekly reports.',
  capabilities:[
    {label:'Cross-tool data aggregation',description:'Pulls from GA4, HubSpot, Stripe, social, email in one view'},
    {label:'KPI tracking & alerting',description:'Monitors your north-star metrics and alerts on anomalies'},
    {label:'Weekly executive report',description:'Auto-generated Monday morning PDF with insights and recommendations'},
    {label:'Actionable recommendations',description:'Not just charts — specific actions to take based on the data'},
  ],
  configFields:[
    {key:'analytics_tools',label:'Connected analytics tools',type:'textarea' as const,placeholder:'Google Analytics 4, HubSpot, Stripe, Mailchimp'},
    {key:'north_star_metric',label:'North-star metric',type:'text' as const,placeholder:'e.g. Monthly Recurring Revenue, Active Users, Qualified Leads'},
    {key:'report_recipients',label:'Report recipients (emails)',type:'text' as const,placeholder:'ceo@company.com, marketing@company.com'},
    {key:'reporting_goals',label:'What decisions should reports help you make?',type:'textarea' as const,placeholder:'e.g. Budget allocation, content strategy, sales priority'},
  ],
}
export default async function AnalyticsPage() {
  const supabase = createServerClient()
  const {data:{session}} = await supabase.auth.getSession()
  if (!session) redirect('/login')
  const [subscription,configs,campaigns] = await Promise.all([getUserSubscription(session.user.id),getAgentConfigs(session.user.id),getUserCampaigns(session.user.id)])
  return <DashboardShell user={session.user} subscription={subscription}><DepartmentPage config={ANALYTICS_CONFIG} agentConfig={configs.find(c=>c.department==='analytics')??null} campaigns={campaigns.filter(c=>c.department==='analytics')}/></DashboardShell>
}
