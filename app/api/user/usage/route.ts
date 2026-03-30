// app/api/user/usage/route.ts
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

async function makeSupabase() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
          try { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)) } catch {}
        },
      },
    }
  )
}

export async function GET() {
  const supabase = await makeSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const month = new Date().toISOString().slice(0, 7)
  const { data } = await supabase.from('usage_logs').select('department, action_count').eq('user_id', user.id).eq('period_month', month)
  const agg: Record<string, number> = {}
  for (const row of data ?? []) agg[row.department] = (agg[row.department] ?? 0) + row.action_count
  const usage = Object.entries(agg).map(([department, total]) => ({ department, total }))
  return NextResponse.json({ usage })
}

export async function POST(request: Request) {
  const supabase = await makeSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await request.json()
  const { department, action_type, action_count = 1, project_id } = body
  const period_month = new Date().toISOString().slice(0, 7)
  const { error } = await supabase.from('usage_logs').insert({ user_id: user.id, project_id, department, action_type, action_count, period_month })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true }, { status: 201 })
}