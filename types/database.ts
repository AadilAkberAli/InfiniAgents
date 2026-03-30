// types/database.ts
// Auto-generate with: npm run db:types
// Or keep this manually in sync with your Supabase schema

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          stripe_customer_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['users']['Insert']>
      }
      pricing_plans: {
        Row: {
          id: string
          name: string
          slug: string
          tagline: string | null
          price_monthly: number
          price_annual: number
          accent_color: string
          glow_color: string
          is_featured: boolean
          is_active: boolean
          sort_order: number
          departments_count: number
          cta_label: string
          cta_href: string
          stripe_monthly_price_id: string | null
          stripe_annual_price_id: string | null
          features: string[]
          limits: PlanLimits
          metadata: Record<string, unknown>
          created_at: string
          updated_at: string
        }
        Insert: Partial<Database['public']['Tables']['pricing_plans']['Row']>
        Update: Partial<Database['public']['Tables']['pricing_plans']['Row']>
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan_id: string
          stripe_subscription_id: string | null
          stripe_customer_id: string | null
          status: SubscriptionStatus
          billing_interval: 'monthly' | 'annual'
          current_period_start: string | null
          current_period_end: string | null
          trial_start: string | null
          trial_end: string | null
          cancel_at_period_end: boolean
          canceled_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Partial<Database['public']['Tables']['subscriptions']['Row']>
        Update: Partial<Database['public']['Tables']['subscriptions']['Row']>
      }
      user_projects: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          website_url: string | null
          logo_url: string | null
          industry: string | null
          is_default: boolean
          is_active: boolean
          settings: Record<string, unknown>
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['user_projects']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['user_projects']['Insert']>
      }
      brand_profiles: {
        Row: {
          id: string
          user_id: string
          project_id: string
          brand_name: string | null
          tagline: string | null
          tone_of_voice: string[]
          target_audience: string | null
          brand_values: string[]
          content_pillars: string[]
          writing_style: string | null
          color_palette: ColorPaletteEntry[]
          fonts: FontEntry[]
          logo_url: string | null
          media_library: MediaEntry[]
          competitor_urls: string[]
          additional_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['brand_profiles']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['brand_profiles']['Insert']>
      }
      agent_templates: {
        Row: {
          id: string
          name: string
          slug: string
          industry: string | null
          description: string | null
          preview_image: string | null
          department_configs: Record<string, unknown>
          is_active: boolean
          sort_order: number
          created_at: string
        }
        Insert: Partial<Database['public']['Tables']['agent_templates']['Row']>
        Update: Partial<Database['public']['Tables']['agent_templates']['Row']>
      }
      usage_logs: {
        Row: {
          id: string
          user_id: string
          project_id: string | null
          department: DepartmentSlug
          action_type: string
          action_count: number
          period_month: string
          metadata: Record<string, unknown>
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['usage_logs']['Row'], 'id' | 'created_at'>
        Update: never
      }
      campaigns: {
        Row: {
          id: string
          user_id: string
          project_id: string | null
          name: string
          department: DepartmentSlug
          status: CampaignStatus
          config: Record<string, unknown>
          stats: CampaignStats
          started_at: string | null
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['campaigns']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['campaigns']['Insert']>
      }
      agent_configs: {
        Row: {
          id: string
          user_id: string
          project_id: string | null
          department: DepartmentSlug
          is_active: boolean
          config: Record<string, unknown>
          last_run_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['agent_configs']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['agent_configs']['Insert']>
      }
      organization_members: {
        Row: {
          id: string
          organization_id: string
          user_id: string
          role: OrgRole
          invited_email: string | null
          invite_status: 'pending' | 'accepted'
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['organization_members']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['organization_members']['Insert']>
      }
      site_content: {
        Row: {
          id: string
          section: string
          key: string
          content: unknown
          is_active: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['site_content']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['site_content']['Insert']>
      }
    }
  }
}

// ── Domain Types ───────────────────────────────────────────────
export type SubscriptionStatus =
  | 'trialing' | 'active' | 'past_due'
  | 'canceled' | 'unpaid' | 'incomplete'

export type DepartmentSlug =
  | 'master' | 'content' | 'media' | 'social'
  | 'email_lead' | 'compliance' | 'analytics'

export type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed'

export type OrgRole = 'owner' | 'admin' | 'member' | 'viewer'

export interface PlanLimits {
  ai_actions: number    // -1 = unlimited
  integrations: number  // -1 = unlimited
  departments: number
  team_members: number  // -1 = unlimited
}

export interface CampaignStats {
  sent?: number
  opened?: number
  clicked?: number
  published?: number
  generated?: number
}

export interface ColorPaletteEntry {
  hex: string
  name: string
}

export interface FontEntry {
  name: string
  url?: string
}

export interface MediaEntry {
  url: string
  type: 'image' | 'video' | 'document'
  name: string
  tags: string[]
  created_at: string
}

// ── Joined / computed types used in the app ─────────────────────
export type PricingPlan = Database['public']['Tables']['pricing_plans']['Row']
export type Subscription = Database['public']['Tables']['subscriptions']['Row']
export type UserProfile = Database['public']['Tables']['users']['Row']
export type UserProject = Database['public']['Tables']['user_projects']['Row']
export type BrandProfile = Database['public']['Tables']['brand_profiles']['Row']
export type AgentTemplate = Database['public']['Tables']['agent_templates']['Row']
export type Campaign = Database['public']['Tables']['campaigns']['Row']
export type AgentConfig = Database['public']['Tables']['agent_configs']['Row']
export type SiteContent = Database['public']['Tables']['site_content']['Row']

export interface SubscriptionWithPlan extends Subscription {
  plan: PricingPlan
}
