-- NIGRUM STARE order storage.
-- Run this once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  email text not null,
  customer jsonb not null,
  items jsonb not null,
  amount_cents integer not null check (amount_cents >= 200),
  currency text not null default 'NGN' check (currency = 'NGN'),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'initialization_failed')),
  paystack_reference text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists orders_email_created_at_idx
  on public.orders (email, created_at desc);

alter table public.orders enable row level security;

-- Intentionally create no public policies.
-- Only the Vercel server, using the Supabase service-role key, can access orders.
