// app/dashboard/compliance/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getAgentConfigs, getUserCampaigns } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DepartmentPage from '@/components/dashboard/DepartmentPage'
export const metadata = { title: 'Compliance AI' }
const CONFIG = {
  slug:'compliance',name:'Compliance AI',symbol:'⬡',color:'#34D399',
  description:'Monitors regulatory changes, reviews outbound content, flags risk, and maintains a live policy library.',
  capabilities:[
    {label:'Regulatory change monitoring',description:'Tracks changes to GDPR, FTC, industry-specific regulations'},
    {label:'Content compliance review',description:'Reviews every piece of content before it goes public'},
    {label:'Risk flagging',description:'Flags claims, promises, or language that could create legal exposure'},
    {label:'Policy library maintenance',description:'Keeps your internal policy docs up to date automatically'},
  ],
  configFields:[
    {key:'industry_regulations',label:'Key regulations to monitor',type:'textarea' as const,placeholder:'GDPR, FTC disclosure rules, HIPAA (if healthcare), financial regulations'},
    {key:'high_risk_topics',label:'High-risk topics / phrases to flag',type:'textarea' as const,placeholder:'e.g. Guaranteed returns, FDA approved, HIPAA compliant'},
    {key:'compliance_jurisdiction',label:'Primary jurisdiction',type:'select' as const,options:['United Kingdom','United States','European Union','Australia','Canada','Global']},
    {key:'review_cadence',label:'Review cadence',type:'select' as const,options:['Every piece before publish','Daily batch review','Weekly review']},
  ],
}
export default async function CompliancePage() {
  const supabase = createServerClient()
  const {data:{session}} = await supabase.auth.getSession()
  if (!session) redirect('/login')
  const [subscription,configs,campaigns] = await Promise.all([getUserSubscription(session.user.id),getAgentConfigs(session.user.id),getUserCampaigns(session.user.id)])
  return <DashboardShell user={session.user} subscription={subscription}><DepartmentPage config={CONFIG} agentConfig={configs.find(c=>c.department==='compliance')??null} campaigns={campaigns.filter(c=>c.department==='compliance')}/></DashboardShell>
}
