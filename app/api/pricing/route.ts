// app/api/pricing/route.ts
// Returns active pricing plans (for client-side fetching if needed)

import { getPricingPlans } from '@/lib/queries'
import { NextResponse } from 'next/server'

export const revalidate = 3600

export async function GET() {
  try {
    const plans = await getPricingPlans()
    return NextResponse.json({ plans })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch plans' }, { status: 500 })
  }
}
