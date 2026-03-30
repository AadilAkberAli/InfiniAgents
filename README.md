# InfiniAgents — Full-Stack Next.js + Supabase + Stripe

**"AI Departments in a Box"** — infiniagents.ai

A complete production-ready SaaS built with Next.js 14 App Router, Supabase (auth + database), and Stripe (subscriptions).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill in env variables
cp .env.local .env.local   # already copied — just fill in the values

# 3. Set up Supabase (see below)

# 4. Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
infiniagents/
├── app/
│   ├── layout.tsx                    ← Root layout + fonts
│   ├── page.tsx                      ← Landing page (server, fetches CMS)
│   ├── login/page.tsx                ← Auth (email + Google OAuth)
│   ├── pricing/page.tsx              ← Standalone pricing page
│   ├── dashboard/
│   │   ├── page.tsx                  ← Overview (protected)
│   │   ├── billing/page.tsx          ← Subscription management
│   │   ├── projects/page.tsx         ← Multi-project management
│   │   ├── brand/page.tsx            ← Brand voice editor
│   │   ├── master/page.tsx           ← Master AI dept
│   │   ├── content/page.tsx          ← Content AI dept
│   │   ├── social/page.tsx           ← Social AI dept
│   │   ├── media/page.tsx            ← Media AI dept
│   │   ├── email-lead/page.tsx       ← Email & Lead AI dept
│   │   ├── compliance/page.tsx       ← Compliance AI dept
│   │   └── analytics/page.tsx        ← Analytics AI dept
│   └── api/
│       ├── auth/callback/route.ts    ← OAuth redirect handler
│       ├── pricing/route.ts          ← Public pricing endpoint
│       ├── site-content/route.ts     ← CMS content endpoint
│       ├── webhooks/stripe/route.ts  ← Stripe webhook handler ⚡
│       └── user/
│           ├── subscription/route.ts ← GET / POST (checkout) / DELETE (cancel)
│           ├── projects/route.ts     ← CRUD user projects
│           ├── usage/route.ts        ← Log + fetch AI action usage
│           └── brand-profile/route.ts← GET / PUT brand profile
│
├── components/
│   ├── sections/                     ← Landing page sections (SSR)
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx           ← Dynamic stats from Supabase
│   │   ├── DepartmentsSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── PricingSection.tsx        ← Dynamic plans + Stripe checkout
│   │   ├── FAQSection.tsx            ← Dynamic FAQ from Supabase CMS
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── dashboard/                    ← Dashboard UI components
│   │   ├── DashboardShell.tsx        ← Sidebar + topbar layout
│   │   ├── DashboardOverview.tsx     ← Stats, dept status, campaigns
│   │   ├── DepartmentPage.tsx        ← Reusable dept template
│   │   ├── BillingPanel.tsx          ← Plan management + Stripe
│   │   ├── ProjectsPanel.tsx         ← Add/remove projects
│   │   └── BrandPanel.tsx            ← Brand voice editor
│   └── ui/
│       └── Skeletons.tsx             ← Loading states
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts                 ← Browser Supabase client
│   │   └── server.ts                 ← Server + admin Supabase clients
│   ├── stripe.ts                     ← Stripe helpers
│   └── queries.ts                    ← All Supabase data queries
│
├── hooks/
│   └── index.ts                      ← useSubscription, useProjects, useUsage
│
├── types/
│   └── database.ts                   ← Full TypeScript types for all tables
│
├── styles/
│   ├── globals.css                   ← Design tokens + global utilities
│   └── dashboard.module.css          ← Dashboard-specific scoped CSS
│
├── supabase/
│   └── schema.sql                    ← Complete DB schema + seed data
│
├── middleware.ts                     ← Auth protection for /dashboard
├── next.config.js
├── vercel.json
├── tsconfig.json
└── .env.local                        ← Fill in your credentials
```

---

## Supabase Setup

### 1. Create a project
Go to [supabase.com](https://supabase.com) → New project

### 2. Run the schema
Dashboard → SQL Editor → New Query → paste `supabase/schema.sql` → Run

This creates all 11 tables, RLS policies, indexes, and seed data (pricing plans, FAQ, templates).

### 3. Enable Google OAuth (optional)
Dashboard → Authentication → Providers → Google → Enable
Add your Google OAuth credentials from [console.cloud.google.com](https://console.cloud.google.com)

### 4. Get your keys
Dashboard → Settings → API → copy:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

---

## Stripe Setup

### 1. Create products
[dashboard.stripe.com](https://dashboard.stripe.com) → Products → Add product

Create 3 products: **Starter** ($99/mo, $79/mo annual), **Growth** ($199/mo, $159/mo annual), **Enterprise** ($499/mo, $399/mo annual)

For each, create two recurring prices (monthly + annual). Copy the `price_XXXX` IDs into `.env.local`.

### 2. Set up webhooks
Dashboard → Developers → Webhooks → Add endpoint

- Endpoint URL: `https://yourdomain.com/api/webhooks/stripe`
- Events to listen for:
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `invoice.payment_failed`
  - `customer.created`

Copy the webhook signing secret → `STRIPE_WEBHOOK_SECRET`

### 3. Local webhook testing
```bash
# Install Stripe CLI
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Project → Settings → Environment Variables
# (add all from .env.local)

# Or use Vercel CLI
vercel env add NEXT_PUBLIC_SUPABASE_URL
# ... add all variables
```

After deploying:
1. Update `NEXT_PUBLIC_APP_URL` to your production URL
2. Update Stripe webhook URL to production endpoint
3. Add production URL to Supabase → Authentication → URL Configuration

---

## Dynamic CMS — Editing Site Content

All landing page content is stored in the `site_content` table.

To update without code changes:
```sql
-- Update hero stats
UPDATE site_content
SET content = '[
  {"value":"7","label":"AI Departments"},
  {"value":"500+","label":"Companies Served"},
  {"value":"0","label":"Daily Management"},
  {"value":"10×","label":"Team Leverage"}
]'
WHERE section = 'hero_stats' AND key = 'stats';

-- Update FAQ
UPDATE site_content
SET content = '[{"q":"New question","a":"New answer"}, ...]'
WHERE section = 'faq' AND key = 'list';

-- Add a testimonial
UPDATE site_content
SET content = content || '[{"name":"...","role":"...","text":"..."}]'::jsonb
WHERE section = 'testimonials' AND key = 'list';
```

To update pricing (no code deploy needed):
```sql
UPDATE pricing_plans SET price_monthly = 12900, price_annual = 9900 WHERE slug = 'starter';
UPDATE pricing_plans SET features = '["New feature", ...]' WHERE slug = 'growth';
```

---

## Adding New Departments

1. Add a new route: `app/dashboard/[dept-name]/page.tsx`
2. Use `DepartmentPage` component with a config object
3. Add `DepartmentSlug` type to `types/database.ts`
4. Add sidebar link in `components/dashboard/DashboardShell.tsx`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (email + Google) |
| Payments | Stripe (subscriptions, webhooks) |
| Styling | Custom CSS (globals + CSS Modules) |
| Fonts | Syne (display) + DM Sans (body) |
| Deployment | Vercel |

---

## Environment Variables Reference

See `.env.local` for all required variables with comments explaining where to find each value.

---

Built by [Infiniotics](https://infiniotics.com) · AI-Powered Full-Stack Studio
