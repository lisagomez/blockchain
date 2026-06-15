-- ============================================================
-- Avatar 0 Tech — Core tables (Fase 1)
-- profiles, plans, licenses, transactions con RLS
-- Vocabulario alineado con ISO 22739:2024 (account_address en lugar de wallet_address)
-- ============================================================

-- ---------------------------------------
-- ENUMS
-- ---------------------------------------
create type license_status as enum ('pending', 'active', 'expired', 'cancelled');
create type billing_cycle as enum ('monthly', 'annual');
create type payment_method as enum ('usdc', 'polar');
create type transaction_status as enum ('pending', 'confirmed', 'failed');
create type account_type as enum ('eoa', 'smart_account');

-- ---------------------------------------
-- profiles
-- ---------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  account_address text,                          -- 0x... EOA o smart account on Base
  account_type account_type not null default 'eoa',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index profiles_account_address_unique
  on public.profiles (lower(account_address))
  where account_address is not null;

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Auto-create profile on auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------
-- plans
-- ---------------------------------------
create table public.plans (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,                     -- starter | pro | scale
  name text not null,
  price_usd_monthly numeric(10,2) not null,
  price_usd_annual numeric(10,2) not null,
  polar_product_id_monthly text,
  polar_product_id_annual text,
  features jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.plans enable row level security;

create policy "plans_select_authenticated" on public.plans
  for select to authenticated using (active = true);

create policy "plans_select_anon" on public.plans
  for select to anon using (active = true);

-- ---------------------------------------
-- licenses
-- ---------------------------------------
create table public.licenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan_id uuid not null references public.plans(id) on delete restrict,
  status license_status not null default 'pending',
  billing_cycle billing_cycle not null,
  payment_method payment_method not null,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index licenses_user_id_idx on public.licenses (user_id);
create index licenses_status_idx on public.licenses (status) where status = 'active';

alter table public.licenses enable row level security;

create policy "licenses_select_own" on public.licenses
  for select using (auth.uid() = user_id);

-- ---------------------------------------
-- transactions
-- ---------------------------------------
create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  license_id uuid not null references public.licenses(id) on delete cascade,
  amount_usd numeric(10,2) not null,
  method payment_method not null,
  status transaction_status not null default 'pending',

  -- USDC fields
  tx_hash text,                                  -- 0x... unique once confirmed
  chain text,                                    -- 'base'
  from_address text,                             -- 0x... payer EOA/smart account

  -- Polar fields
  polar_payment_id text,                         -- unique payment id from Polar webhook

  -- Compliance MX
  uif_reportable boolean not null default false, -- true si amount_usd > ~$1180 (210 UMA)

  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

create unique index transactions_tx_hash_unique
  on public.transactions (lower(tx_hash))
  where tx_hash is not null;

create unique index transactions_polar_payment_id_unique
  on public.transactions (polar_payment_id)
  where polar_payment_id is not null;

create index transactions_license_id_idx on public.transactions (license_id);

alter table public.transactions enable row level security;

create policy "transactions_select_own" on public.transactions
  for select using (
    license_id in (select id from public.licenses where user_id = auth.uid())
  );

-- ---------------------------------------
-- updated_at trigger helper
-- ---------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger licenses_set_updated_at
  before update on public.licenses
  for each row execute function public.set_updated_at();
