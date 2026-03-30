// lib/queries.ts
// All Supabase data fetching functions — server-side only (no 'use client')

import { createServerClient, createAdminClient } from '@/lib/supabase/server'
import type {
  PricingPlan, Subscription, SubscriptionWithPlan,
  UserProfile, UserProject, BrandProfile,
  AgentTemplate, Campaign, AgentConfig, SiteContent
} from '@/types/database'

// ════════════════════════════════════════════════════════════
// PRICING
// ════════════════════════════════════════════════════════════

export async function getPricingPlans(): Promise<PricingPlan[]> {
  const supabase = await createServerClient()
  const { data, error } = await supabase
    .from('pricing_plans')
    .select('*')
    .eq('is_active', true)
    .order('sort_order')
  if (error) throw new Error(`getPricingPlans: ${error.message}`)
  return (data ?? []) as PricingPlan[]
}

export async function getPlanBySlug(slug: string): Promise<PricingPlan | null> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('pricing_plans')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()
  return (data as PricingPlan | null) ?? null
}

// ════════════════════════════════════════════════════════════
// USER PROFILE
// ════════════════════════════════════════════════════════════

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()
  return (data as UserProfile | null) ?? null
}

// ════════════════════════════════════════════════════════════
// SUBSCRIPTIONS
// ════════════════════════════════════════════════════════════

export async function getUserSubscription(
  userId: string
): Promise<SubscriptionWithPlan | null> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('subscriptions')
    .select(`*, plan:pricing_plans(*)`)
    .eq('user_id', userId)
    .in('status', ['active', 'trialing', 'past_due'])
    .order('created_at', { ascending: false })
    .limit(1)
    .single()
  return (data as unknown as SubscriptionWithPlan | null) ?? null
}

// ════════════════════════════════════════════════════════════
// PROJECTS
// ════════════════════════════════════════════════════════════

export async function getUserProjects(userId: string): Promise<UserProject[]> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('user_projects')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .order('is_default', { ascending: false })
    .order('created_at')
  return (data as UserProject[]) ?? []
}

// ════════════════════════════════════════════════════════════
// BRAND PROFILES
// ════════════════════════════════════════════════════════════

export async function getBrandProfile(
  userId: string,
  projectId: string
): Promise<BrandProfile | null> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('brand_profiles')
    .select('*')
    .eq('user_id', userId)
    .eq('project_id', projectId)
    .single()
  return (data as BrandProfile | null) ?? null
}

// ════════════════════════════════════════════════════════════
// CAMPAIGNS & AGENT CONFIGS
// ════════════════════════════════════════════════════════════

export async function getUserCampaigns(
  userId: string,
  projectId?: string
): Promise<Campaign[]> {
  const supabase = await createServerClient()
  let query = supabase
    .from('campaigns')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (projectId) query = query.eq('project_id', projectId)
  const { data } = await query
  return (data as Campaign[]) ?? []
}

export async function getAgentConfigs(
  userId: string,
  projectId?: string
): Promise<AgentConfig[]> {
  const supabase = await createServerClient()
  let query = supabase
    .from('agent_configs')
    .select('*')
    .eq('user_id', userId)
  if (projectId) query = query.eq('project_id', projectId)
  const { data } = await query
  return (data as AgentConfig[]) ?? []
}

// ════════════════════════════════════════════════════════════
// AGENT TEMPLATES
// ════════════════════════════════════════════════════════════

export async function getAgentTemplates(): Promise<AgentTemplate[]> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('agent_templates')
    .select('*')
    .eq('is_active', true)
    .order('sort_order')
  return (data as AgentTemplate[]) ?? []
}

// ════════════════════════════════════════════════════════════
// USAGE
// ════════════════════════════════════════════════════════════

export async function getMonthlyUsage(
  userId: string
): Promise<{ department: string; total: number }[]> {
  const supabase = await createServerClient()
  const month = new Date().toISOString().slice(0, 7)
  const { data } = await supabase
    .from('usage_logs')
    .select('department, action_count')
    .eq('user_id', userId)
    .eq('period_month', month)

  if (!data) return []

  // Cast each row explicitly to avoid 'never' inference on partial selects
  const rows = data as { department: string; action_count: number }[]
  const agg: Record<string, number> = {}
  for (const row of rows) {
    agg[row.department] = (agg[row.department] ?? 0) + row.action_count
  }
  return Object.entries(agg).map(([department, total]) => ({ department, total }))
}

// ════════════════════════════════════════════════════════════
// SITE CONTENT (CMS)
// ════════════════════════════════════════════════════════════

export async function getSiteContent(section: string, key: string): Promise<unknown | null> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('site_content')
    .select('content')
    .eq('section', section)
    .eq('key', key)
    .eq('is_active', true)
    .single()
  // Cast to access .content — partial select returns unknown shape to TS
  return (data as { content: unknown } | null)?.content ?? null
}

export async function getSiteContentBySection(section: string): Promise<SiteContent[]> {
  const supabase = await createServerClient()
  const { data } = await supabase
    .from('site_content')
    .select('*')
    .eq('section', section)
    .eq('is_active', true)
    .order('sort_order')
  return (data as SiteContent[]) ?? []
}

// ════════════════════════════════════════════════════════════
// ADMIN HELPERS (service role — webhooks only, bypasses RLS)
// ════════════════════════════════════════════════════════════

export async function upsertSubscription(sub: Partial<Subscription>) {
  const admin = createAdminClient()
  // Use 'as any' to bypass strict Insert type — service role writes are intentional
  const { error } = await admin
    .from('subscriptions')
    .upsert(sub as any, { onConflict: 'stripe_subscription_id' })
  if (error) throw new Error(`upsertSubscription: ${error.message}`)
}

export async function setStripeCustomerId(userId: string, customerId: string) {
  const admin = createAdminClient()
  await admin
    .from('users')
    .update({ stripe_customer_id: customerId } as any)
    .eq('id', userId)
}

export async function getUserByStripeCustomerId(
  customerId: string
): Promise<UserProfile | null> {
  const admin = createAdminClient()
  const { data } = await admin
    .from('users')
    .select('*')
    .eq('stripe_customer_id', customerId)
    .single()
  return (data as UserProfile | null) ?? null
}

export async function getPlanByStripePriceId(
  priceId: string
): Promise<PricingPlan | null> {
  const admin = createAdminClient()
  const { data } = await admin
    .from('pricing_plans')
    .select('*')
    .or(`stripe_monthly_price_id.eq.${priceId},stripe_annual_price_id.eq.${priceId}`)
    .single()
  return (data as PricingPlan | null) ?? null
}