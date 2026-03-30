// app/dashboard/media/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { getUserSubscription, getAgentConfigs, getUserCampaigns } from '@/lib/queries'
import DashboardShell from '@/components/dashboard/DashboardShell'
import DepartmentPage from '@/components/dashboard/DepartmentPage'
export const metadata = { title: 'Media AI' }
const CONFIG = {
  slug:'media',name:'Media AI',symbol:'◈',color:'#FF6B9D',
  description:'Generates images, resizes assets, writes video scripts, and manages your media library automatically.',
  capabilities:[
    {label:'AI image generation',description:'Creates on-brand images for blog posts, social, and ads'},
    {label:'Asset resizing & formatting',description:'Auto-resizes for each platform: 1:1, 16:9, 9:16, etc.'},
    {label:'Video script writing',description:'Short-form scripts for Reels, TikTok, YouTube Shorts'},
    {label:'Media library management',description:'Tags, organises and makes your assets searchable'},
  ],
  configFields:[
    {key:'image_style',label:'Brand image style',type:'textarea' as const,placeholder:'e.g. Clean, minimal, dark backgrounds, tech-forward, uses brand purple (#7C5CFC)'},
    {key:'image_tool',label:'Preferred AI image tool',type:'select' as const,options:['DALL-E 3','Midjourney','Stable Diffusion','Ideogram','None — text only']},
    {key:'video_platforms',label:'Video platforms',type:'text' as const,placeholder:'YouTube Shorts, Instagram Reels, TikTok'},
    {key:'asset_storage',label:'Asset storage / CDN',type:'select' as const,options:['Supabase Storage (default)','Cloudinary','AWS S3','Google Drive','Dropbox']},
  ],
}
export default async function MediaPage() {
  const supabase = createServerClient()
  const {data:{session}} = await supabase.auth.getSession()
  if (!session) redirect('/login')
  const [subscription,configs,campaigns] = await Promise.all([getUserSubscription(session.user.id),getAgentConfigs(session.user.id),getUserCampaigns(session.user.id)])
  return <DashboardShell user={session.user} subscription={subscription}><DepartmentPage config={CONFIG} agentConfig={configs.find(c=>c.department==='media')??null} campaigns={campaigns.filter(c=>c.department==='media')}/></DashboardShell>
}

// ─────────────────────────────────────────────────────────
// app/dashboard/master/page.tsx  (Master AI orchestrator)
// ─────────────────────────────────────────────────────────
