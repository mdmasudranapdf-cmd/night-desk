-- Night Desk — E-Commerce Night Support Agency
-- PostgreSQL / Supabase Schema with Role-Based Access Control (RLS)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles (extends auth.users with role)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'agent', 'client')) DEFAULT 'client',
  store_name TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Subscription Plans
CREATE TABLE IF NOT EXISTS public.plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  tagline TEXT DEFAULT '',
  price_monthly NUMERIC(10, 2) NOT NULL CHECK (price_monthly >= 0),
  currency TEXT NOT NULL DEFAULT 'BDT',
  hours_window TEXT NOT NULL,
  channels TEXT[] NOT NULL DEFAULT ARRAY['Facebook', 'Instagram', 'WhatsApp'],
  features TEXT[] NOT NULL DEFAULT '{}',
  is_popular BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Client Subscriptions / Requests
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  plan_id UUID REFERENCES public.plans(id) ON DELETE SET NULL,
  store_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  preferred_hours TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'active', 'paused', 'rejected')) DEFAULT 'pending',
  sop_notes TEXT DEFAULT '',
  starts_at DATE,
  ends_at DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Agent Shifts
CREATE TABLE IF NOT EXISTS public.shifts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  agent_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  subscription_id UUID NOT NULL REFERENCES public.subscriptions(id) ON DELETE CASCADE,
  shift_date DATE NOT NULL,
  time_window TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('scheduled', 'checked_in', 'completed')) DEFAULT 'scheduled',
  check_in_at TIMESTAMPTZ,
  check_out_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Daily Support Reports
CREATE TABLE IF NOT EXISTS public.daily_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subscription_id UUID NOT NULL REFERENCES public.subscriptions(id) ON DELETE CASCADE,
  agent_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  report_date DATE NOT NULL,
  messages_handled INT NOT NULL DEFAULT 0,
  orders_confirmed INT NOT NULL DEFAULT 0,
  issues_resolved INT NOT NULL DEFAULT 0,
  pending_issues INT NOT NULL DEFAULT 0,
  summary TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending_review', 'approved', 'needs_revision')) DEFAULT 'pending_review',
  admin_note TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_reports ENABLE ROW LEVEL SECURITY;

-- Public can view active plans
CREATE POLICY "Public can view active plans"
  ON public.plans FOR SELECT USING (is_active = true);

-- Super Admin helper
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'super_admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Super Admin full access policies
CREATE POLICY "Super admin full access profiles" ON public.profiles FOR ALL USING (public.is_super_admin());
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Super admin manage plans" ON public.plans FOR ALL USING (public.is_super_admin());

CREATE POLICY "Super admin manage subscriptions" ON public.subscriptions FOR ALL USING (public.is_super_admin());
CREATE POLICY "Clients view own subscriptions" ON public.subscriptions FOR SELECT USING (client_id = auth.uid());
CREATE POLICY "Public can request subscription" ON public.subscriptions FOR INSERT WITH CHECK (true);

CREATE POLICY "Super admin manage shifts" ON public.shifts FOR ALL USING (public.is_super_admin());
CREATE POLICY "Agents view own shifts" ON public.shifts FOR SELECT USING (agent_id = auth.uid());
CREATE POLICY "Agents update own shifts" ON public.shifts FOR UPDATE USING (agent_id = auth.uid());

CREATE POLICY "Super admin manage reports" ON public.daily_reports FOR ALL USING (public.is_super_admin());
CREATE POLICY "Agents submit and view own reports" ON public.daily_reports FOR SELECT USING (agent_id = auth.uid());
CREATE POLICY "Agents insert reports" ON public.daily_reports FOR INSERT WITH CHECK (agent_id = auth.uid());
CREATE POLICY "Clients view approved reports" ON public.daily_reports FOR SELECT USING (
  status = 'approved' AND EXISTS (
    SELECT 1 FROM public.subscriptions s WHERE s.id = subscription_id AND s.client_id = auth.uid()
  )
);
