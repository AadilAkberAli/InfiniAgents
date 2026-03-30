// app/page.tsx
// Public landing page — Server Component
// Fetches pricing, FAQ, stats from Supabase (dynamic CMS)

import { Suspense } from 'react'
import { getPricingPlans, getSiteContent } from '@/lib/queries'
import Navbar from '@/components/sections/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import DepartmentsSection from '@/components/sections/DepartmentsSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import PricingSection from '@/components/sections/PricingSection'
import FAQSection from '@/components/sections/FAQSection'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/sections/Footer'
import { PricingPlanSkeleton } from '@/components/ui/Skeletons'

export const revalidate = 3600 // Re-fetch CMS data every hour

export default async function HomePage() {
  // Fetch all dynamic data in parallel
  const [plans, heroStats, faqItems] = await Promise.all([
    getPricingPlans(),
    getSiteContent('hero_stats', 'stats'),
    getSiteContent('faq', 'list'),
  ])

  return (
    <>
      <Navbar />
      <main>
        <HeroSection stats={heroStats as HeroStat[]} />

        <DepartmentsSection />

        <div className="ia-container">
          <div className="ia-divider" />
        </div>

        <HowItWorksSection />

        <div className="ia-container">
          <div className="ia-divider" />
        </div>

        <Suspense fallback={<PricingPlanSkeleton />}>
          <PricingSection plans={plans} />
        </Suspense>

        <div className="ia-container">
          <div className="ia-divider" />
        </div>

        <FAQSection items={faqItems as FAQItem[]} />

        <CTASection />
      </main>
      <Footer />
    </>
  )
}

// Types for CMS data
interface HeroStat { value: string; label: string }
interface FAQItem  { q: string; a: string }
