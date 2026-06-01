-- Schema SQL para o projeto Dulcita E-commerce
-- Tabelas usadas no app: products e orders.

-- Extensões necessárias para UUIDs no PostgreSQL/Supabase.
create extension if not exists "pgcrypto";

-- Tabela de produtos
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric(10,2) not null default 0,
  image text not null,
  flavors text[] not null default array[]::text[],
  category text not null,
  badge text,
  created_at timestamptz not null default now()
);

-- Tabela de pedidos
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  items jsonb not null,
  total numeric(10,2) not null default 0,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Índices úteis
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_orders_user_id on public.orders(user_id);
create index if not exists idx_orders_status on public.orders(status);
