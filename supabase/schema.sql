-- ================================================================
-- AI Project Explorer — Supabase Schema & Seed Data
-- Run this ONCE in your Supabase SQL Editor (Dashboard → SQL Editor)
-- ================================================================

-- ── 1. PROJECTS ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS projects (
  id                   uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                 text        UNIQUE NOT NULL,
  title                text        NOT NULL,
  tagline              text        NOT NULL,
  description          text        NOT NULL,
  tech_stack           text[]      NOT NULL DEFAULT '{}',
  playstore_url        text,
  appstore_url         text,
  web_url              text,
  screenshot_urls      jsonb       NOT NULL DEFAULT '[]',
  architecture_diagram text,
  erd_diagram          text,
  userflow_diagram     text,
  color_accent         text        NOT NULL DEFAULT '#22d3ee',
  is_active            boolean     NOT NULL DEFAULT true,
  sort_order           int         NOT NULL DEFAULT 0,
  created_at           timestamptz NOT NULL DEFAULT now()
);

-- ── 2. PRICING PLANS ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pricing_plans (
  id             uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  tier_name      text        NOT NULL,
  price_monthly  numeric     NOT NULL,
  price_yearly   numeric     NOT NULL,
  features       jsonb       NOT NULL DEFAULT '[]',
  is_featured    boolean     NOT NULL DEFAULT false,
  cta_label      text        NOT NULL DEFAULT 'Get Started',
  cta_url        text        NOT NULL DEFAULT '#contact',
  sort_order     int         NOT NULL DEFAULT 0,
  created_at     timestamptz NOT NULL DEFAULT now()
);

-- ── 3. FAQS ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS faqs (
  id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  question   text        NOT NULL,
  answer     text        NOT NULL,
  order_num  int         NOT NULL DEFAULT 0,
  category   text        NOT NULL DEFAULT 'General',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ── 4. TESTIMONIALS ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
  id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text        NOT NULL,
  role       text        NOT NULL,
  company    text,
  quote      text        NOT NULL,
  avatar_url text,
  rating     int         NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  is_active  boolean     NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ── 5. CHAT SESSIONS ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS chat_sessions (
  id            uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id    text        UNIQUE NOT NULL,
  message_count int         NOT NULL DEFAULT 0,
  cta_shown     boolean     NOT NULL DEFAULT false,
  email         text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- ================================================================
-- RLS POLICIES
-- ================================================================

ALTER TABLE projects       ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_plans  ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs           ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials   ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions  ENABLE ROW LEVEL SECURITY;

-- Public read
CREATE POLICY "public_read_projects"      ON projects       FOR SELECT USING (is_active = true);
CREATE POLICY "public_read_pricing"       ON pricing_plans  FOR SELECT USING (true);
CREATE POLICY "public_read_faqs"          ON faqs           FOR SELECT USING (true);
CREATE POLICY "public_read_testimonials"  ON testimonials   FOR SELECT USING (true);

-- Chat sessions — anyone can write their own
CREATE POLICY "public_insert_sessions"    ON chat_sessions  FOR INSERT WITH CHECK (true);
CREATE POLICY "public_update_sessions"    ON chat_sessions  FOR UPDATE USING (true);
CREATE POLICY "public_read_sessions"      ON chat_sessions  FOR SELECT USING (true);

-- Admin full access (authenticated users)
CREATE POLICY "auth_all_projects"         ON projects       FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "auth_all_pricing"          ON pricing_plans  FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "auth_all_faqs"             ON faqs           FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "auth_all_testimonials"     ON testimonials   FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "auth_all_sessions"         ON chat_sessions  FOR ALL USING (auth.role() = 'authenticated');

-- ================================================================
-- SEED DATA
-- ================================================================

-- ── Pricing Plans ─────────────────────────────────────────────
INSERT INTO pricing_plans (tier_name, price_monthly, price_yearly, features, is_featured, cta_label, cta_url, sort_order) VALUES
('Starter', 2999, 29990,
  '["MVP scoping & architecture","1 core feature module","Basic auth & database","2 revision rounds","30-day post-launch support","Source code ownership"]',
  false, 'Start Your MVP', '#contact', 1),
('Growth', 5999, 59990,
  '["Everything in Starter","3–5 feature modules","Payment integration","Admin dashboard","Push notifications","Analytics setup","60-day support","Weekly progress calls"]',
  true, 'Book Free Consultation', '#contact', 2),
('Scale', 9999, 99990,
  '["Everything in Growth","Unlimited feature modules","AI/ML integrations","Multi-platform (iOS + Android + Web)","Dedicated CTO","3-month support SLA","Performance audits","Team onboarding"]',
  false, 'Let''s Talk', '#contact', 3);

-- ── FAQs ──────────────────────────────────────────────────────
INSERT INTO faqs (question, answer, order_num, category) VALUES
('How long does it take to build an app?', 'Most MVPs ship in 8–10 weeks. Complex multi-platform products may take 12–16 weeks. We break every project into 2-week sprints so you see real progress from day one.', 1, 'Process'),
('Do I need a technical background to work with you?', 'Not at all! We work exclusively with non-technical founders. Our job is to translate your vision into working software — you focus on your business, we handle the engineering.', 2, 'Process'),
('How does your development process work?', 'We start with a scoping call to understand your vision. Then we build a detailed spec and architecture doc. Development happens in 2-week sprints with demos. You''re involved throughout — no black boxes.', 3, 'Process'),
('Who owns the code after the project?', 'You own 100% of the source code, IP, and all assets from day one. We sign an IP assignment agreement before any work begins. No lock-in, no surprises.', 4, 'Legal'),
('Do you sign NDAs?', 'Yes, we sign NDAs before any project discussions if requested. Your idea is safe with us — we never share client project details.', 5, 'Legal'),
('What tech stack do you use?', 'We pick the right tool for each job. Mobile: React Native or Flutter. Web: Next.js. Backend: Node.js or Python with Supabase or Firebase. AI: OpenAI, Anthropic Claude, or fine-tuned open models. We never lock you into a proprietary stack.', 6, 'Technical'),
('Can you build AI-powered features into my app?', 'Absolutely — it''s our speciality. From conversational AI and RAG pipelines to computer vision and recommendation engines, we''ve shipped production AI into all three of our flagship products.', 7, 'Technical'),
('Can you work with my existing codebase?', 'Yes. We audit existing codebases and can take over, extend, or refactor. We''ll be honest upfront if a rebuild is more efficient.', 8, 'Technical'),
('What happens if I want changes after launch?', 'All plans include post-launch support. For ongoing development, we offer retainer arrangements starting at $1,500/month for 20 hours per month.', 9, 'Pricing'),
('How is payment structured?', 'Milestone-based: 30% upfront, 40% at mid-project review, 30% on final delivery. No payment is due until you''re satisfied at each milestone.', 10, 'Pricing'),
('Are there any hidden costs?', 'Never. Third-party services (Supabase, Stripe, OpenAI API) are passed through at cost with a full upfront estimate.', 11, 'Pricing'),
('Do you work with international founders?', 'Yes! Our team is distributed and we work across all timezones. We hold syncs at times that work for you.', 12, 'Process');

-- ── Testimonials ──────────────────────────────────────────────
INSERT INTO testimonials (name, role, company, quote, rating) VALUES
('Sarah Chen',    'Founder & CEO', 'NutriTrack',  'They took my napkin sketch and shipped a production app in 9 weeks. The AI nutrition engine is genuinely magical — users call it the smartest food app they''ve ever used.', 5),
('Marcus Webb',   'Co-Founder',    'LeaseFlow',   'As a non-technical founder I was terrified of getting ripped off. Transparent, fast, and the architecture scaled from 0 to 50k users without a hiccup.', 5),
('Priya Nair',    'CEO',           'CareConnect', 'They built our telehealth platform with HIPAA compliance, real-time video, and an AI triage system. Three competitors have tried to copy it. The engineering is just that good.', 5),
('James Okafor',  'Founder',       'ShiftSync',   'Honest, fast, and they actually care about your product succeeding. The admin dashboard saved our ops team 20 hours a week.', 5),
('Amelia Torres', 'CPO',           'FundFlow',    'We came with a complex fintech idea. They delivered an MVP that closed our seed round. Irreplaceable partners.', 5);

-- ── Projects ──────────────────────────────────────────────────
INSERT INTO projects (slug, title, tagline, description, tech_stack, playstore_url, appstore_url, screenshot_urls, architecture_diagram, erd_diagram, userflow_diagram, color_accent, sort_order)
VALUES
(
  'medloop', 'MedLoop', 'AI-powered medication management for chronic care patients',
  'MedLoop is a healthcare app that uses AI to help chronic care patients manage complex medication schedules, track symptoms, and share real-time health data with their care team. Features include smart reminders with adaptive scheduling, an AI symptom checker, pharmacy integration for refill automation, and a clinician dashboard with population health analytics. Built with HIPAA compliance from the ground up.',
  ARRAY['React Native','Node.js','Supabase','OpenAI GPT-4','Python','TensorFlow Lite','Firebase FCM'],
  'https://play.google.com/store', 'https://apps.apple.com',
  '["https://placehold.co/390x844/0f172a/22d3ee?text=MedLoop+Home","https://placehold.co/390x844/0f172a/22d3ee?text=Medication+Schedule","https://placehold.co/390x844/0f172a/22d3ee?text=AI+Symptom+Check"]',
  'graph TD
    A[Patient App] -->|REST| B[API Gateway]
    B --> C[Auth Service]
    B --> D[Medication Service]
    B --> E[AI Engine / Python]
    D --> F[(Supabase DB)]
    E --> G[OpenAI GPT-4]
    E --> F
    B --> H[Notification Service]
    I[Clinician Dashboard] --> B',
  'erDiagram
    PATIENTS ||--o{ MEDICATIONS : has
    PATIENTS ||--o{ SYMPTOMS : logs
    MEDICATIONS ||--o{ DOSES : schedules
    DOSES ||--o| DOSE_LOGS : tracks
    CLINICIANS ||--o{ PATIENTS : monitors
    PATIENTS { uuid id; text name; jsonb conditions }
    MEDICATIONS { uuid id; text name; text dosage; text frequency }',
  'flowchart LR
    A([Open App]) --> B{Logged in?}
    B -- No --> C[Onboarding]
    B -- Yes --> D[Dashboard]
    C --> D
    D --> E[View Schedule]
    D --> F[Log Dose]
    D --> G[AI Symptom Check]
    G --> H{Severity?}
    H -- High --> I[Alert Clinician]
    H -- Low --> J[Self-care Tips]',
  '#22d3ee', 1
),
(
  'promptlyapps', 'PromptlyApps', 'No-code AI app builder for non-technical founders',
  'PromptlyApps is a SaaS platform that lets non-technical founders build, deploy, and monetize AI-powered web apps using a visual prompt-driven wizard. Users describe their app in plain English, choose a template, configure data sources, and ship a production app — no code required. Features a marketplace of pre-built AI modules, Stripe-powered billing, and a white-label option for agencies.',
  ARRAY['Next.js 14','TypeScript','Supabase','Stripe','Anthropic Claude','Vercel','Tailwind CSS'],
  NULL, NULL,
  '["https://placehold.co/1280x800/0f172a/818cf8?text=PromptlyApps+Builder","https://placehold.co/1280x800/0f172a/818cf8?text=Module+Marketplace","https://placehold.co/1280x800/0f172a/818cf8?text=Deploy+Preview"]',
  'graph TD
    A[User Browser] --> B[Next.js App Router]
    B --> C[Supabase Auth]
    B --> D[App Builder Engine]
    D --> E[Claude API]
    D --> F[Template Registry]
    D --> G[(Supabase DB)]
    B --> H[Stripe Billing]
    B --> I[Vercel Deploy API]
    I --> J[Generated App]',
  'erDiagram
    USERS ||--o{ APPS : builds
    APPS ||--o{ MODULES : contains
    APPS ||--o{ DEPLOYMENTS : has
    USERS ||--o{ SUBSCRIPTIONS : has
    APPS { uuid id; text name; text status; jsonb settings }
    MODULES { uuid id; text type; jsonb prompt_config }',
  'flowchart LR
    A([Visit App]) --> B[Describe Your App]
    B --> C[AI Suggests Modules]
    C --> D[Pick Template]
    D --> E[Configure Data]
    E --> F[Preview Live]
    F --> G{Happy?}
    G -- No --> B
    G -- Yes --> H[Choose Plan]
    H --> I[Deploy & Share]',
  '#818cf8', 2
),
(
  'infinisignal', 'InfiniSignal', 'Real-time market intelligence platform powered by AI signals',
  'InfiniSignal is a B2B SaaS platform for retail traders and small hedge funds that aggregates signals from news, social sentiment, options flow, and technical indicators. It uses AI to rank and explain trade ideas in plain English. Features include a real-time WebSocket feed, customizable watchlists, backtesting engine, and a Discord bot for signal delivery.',
  ARRAY['Next.js','Python','FastAPI','WebSockets','Supabase','Redis','OpenAI','Docker','AWS'],
  NULL, NULL,
  '["https://placehold.co/1280x800/0f172a/f59e0b?text=InfiniSignal+Dashboard","https://placehold.co/1280x800/0f172a/f59e0b?text=AI+Signal+Feed","https://placehold.co/1280x800/0f172a/f59e0b?text=Backtest+Engine"]',
  'graph TD
    A[Data Ingestion Workers] -->|Stream| B[Signal Processor]
    B --> C[AI Engine / FastAPI]
    C --> D[GPT-4 Explainer]
    C --> E[(Supabase DB)]
    C --> F[(Redis Cache)]
    D --> G[WebSocket Hub]
    G --> H[Next.js Dashboard]
    G --> I[Discord Bot]
    J[Market Data APIs] --> A
    K[Social Sentiment] --> A',
  'erDiagram
    USERS ||--o{ WATCHLISTS : has
    WATCHLISTS ||--o{ TICKERS : contains
    SIGNALS ||--o{ SIGNAL_TICKERS : targets
    USERS ||--o{ ALERTS : configures
    USERS ||--o{ BACKTESTS : runs
    SIGNALS { uuid id; text ticker; float confidence; text ai_explanation; timestamptz fired_at }
    BACKTESTS { uuid id; jsonb strategy; float sharpe_ratio }',
  'flowchart LR
    A([Login]) --> B[Signal Feed]
    B --> C[Browse Signals]
    C --> D[AI Explanation]
    D --> E{Interested?}
    E -- Yes --> F[Add to Watchlist]
    E -- No --> C
    F --> G[Set Alert]
    G --> H[Notified via Discord]
    B --> I[Run Backtest]
    I --> J[View P&L Report]',
  '#f59e0b', 3
);
