// app/dashboard/email-lead/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getAgentConfigs, getUserCampaigns } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DepartmentPage from '@/components/dashboard/DepartmentPage'
export const metadata = { title: 'Email & Lead AI' }
const CONFIG = {
  slug:'email_lead',name:'Email & Lead AI',symbol:'⬖',color:'#FFB547',
  description:'Runs drip campaigns, scores leads, personalises outreach, and books discovery calls automatically.',
  capabilities:[
    {label:'Drip campaign management',description:'Automated email sequences triggered by user behaviour'},
    {label:'Lead scoring & nurturing',description:'Scores inbound leads and moves them through your pipeline'},
    {label:'Personalised outreach',description:'Sends tailored cold emails with dynamic personalisation at scale'},
    {label:'Calendar booking automation',description:'Books discovery calls directly into your calendar'},
  ],
  configFields:[
    {key:'email_platform',label:'Email platform',type:'select' as const,options:['Mailchimp','HubSpot','ActiveCampaign','Klaviyo','ConvertKit','Resend','Other']},
    {key:'crm',label:'CRM',type:'select' as const,options:['HubSpot','Salesforce','Pipedrive','Airtable','Notion','None']},
    {key:'weekly_email_volume',label:'Weekly email volume',type:'select' as const,options:['< 500','500–2,000','2,000–10,000','10,000+']},
    {key:'lead_goal',label:'Lead generation goal',type:'textarea' as const,placeholder:'e.g. 50 qualified leads per month, 10 booked demos per week'},
    {key:'sequence_notes',label:'Campaign / sequence notes',type:'textarea' as const,placeholder:'e.g. 5-email welcome sequence, weekly newsletter, monthly re-engagement campaign'},
  ],
}
export default async function EmailLeadPage() {
  const supabase = createServerClient()
  const {data:{session}} = await supabase.auth.getSession()
  if (!session) redirect('/login')
  const [subscription,configs,campaigns] = await Promise.all([getUserSubscription(session.user.id),getAgentConfigs(session.user.id),getUserCampaigns(session.user.id)])
  return <DashboardShell user={session.user} subscription={subscription}><DepartmentPage config={CONFIG} agentConfig={configs.find(c=>c.department==='email_lead')??null} campaigns={campaigns.filter(c=>c.department==='email_lead')}/></DashboardShell>
}
