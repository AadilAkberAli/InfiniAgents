// app/pricing/page.tsx
import { getPricingPlans } from '@/lib/queries'
import PricingSection from '@/components/sections/PricingSection'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'

export const metadata = { title: 'Pricing' }
export const revalidate = 3600

export default async function PricingPage() {
  const plans = await getPricingPlans()

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 80 }}>
        <PricingSection plans={plans} />
      </main>
      <Footer />
    </>
  )
}
