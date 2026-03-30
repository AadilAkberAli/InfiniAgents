// app/layout.tsx
import type { Metadata } from 'next'
import { createServerClient } from '@/lib/supabase/server'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'InfiniAgents — AI Departments in a Box',
    template: '%s | InfiniAgents',
  },
  description:
    'Run your entire company with autonomous AI departments. Master AI, Content, Media, Social, Email & Lead, Compliance, and Analytics — zero daily management.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'https://infiniagents.ai'),
  openGraph: {
    title: 'InfiniAgents — AI Departments in a Box',
    description: 'Seven autonomous AI departments. Zero daily management.',
    url: 'https://infiniagents.ai',
    siteName: 'InfiniAgents',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InfiniAgents — AI Departments in a Box',
  },
  robots: { index: true, follow: true },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Pre-fetch session server-side so initial render has auth state
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  return (
    <html lang="en" data-auth={session ? 'true' : 'false'}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Global background orbs */}
        <div className="ia-bg-orbs" aria-hidden="true">
          <span className="orb orb-1" />
          <span className="orb orb-2" />
          <span className="orb orb-3" />
        </div>
        {children}
      </body>
    </html>
  )
}
