// app/api/site-content/route.ts
import { getSiteContentBySection } from '@/lib/queries'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export const revalidate = 3600

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const section = searchParams.get('section')
  if (!section) return NextResponse.json({ error: 'section required' }, { status: 400 })

  try {
    const content = await getSiteContentBySection(section)
    return NextResponse.json({ content })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 })
  }
}
