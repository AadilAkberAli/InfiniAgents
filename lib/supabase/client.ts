// lib/supabase/client.ts
// Browser-side Supabase client — use in 'use client' components
// Uses @supabase/ssr (replaces deprecated @supabase/auth-helpers-nextjs)

import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/types/database'

export const createClient = () =>
  createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )