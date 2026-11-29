-- 0001_base_schema.sql
-- Ambiente alvo: STAGING (projeto novas-vestes-staging, ref msxbtsrvidumqsvknkbm).
-- Nunca aplicar em produção sem testar aqui antes e com "pode" explícito.
--
-- Regras aplicadas (documentacao/AGENTS.md, secao "Regras de modelagem de dados"):
--   1. IDs são UUID v4 (gen_random_uuid), nunca serial.
--   2. Toda tabela de negócio tem tenant_id uuid not null.
--   3. RLS ligado em toda tabela. Sem policy nesta migration: acesso negado por padrão.
--   4. Dado consultável fica em coluna própria, não em JSON.
--   5. Tamanho é enum (size_enum), para ordenar corretamente (pegadinha 1 do parecer).
--
-- Valores monetários em centavos (inteiro) para evitar erro de arredondamento.

create type size_enum as enum ('P', 'M', 'G', '38', '40', '42');

create table tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  tenant_id uuid not null references tenants (id),
  full_name text,
  role text not null default 'customer' check (role in ('customer', 'master')),
  created_at timestamptz not null default now()
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id),
  name text not null,
  slug text not null,
  created_at timestamptz not null default now(),
  unique (tenant_id, slug)
);

create table products (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id),
  category_id uuid references categories (id),
  name text not null,
  slug text not null,
  description text,
  price_cents integer not null check (price_cents >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (tenant_id, slug)
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id),
  product_id uuid not null references products (id) on delete cascade,
  size size_enum not null,
  created_at timestamptz not null default now(),
  unique (product_id, size)
);

create table inventory (
  variant_id uuid primary key references product_variants (id) on delete cascade,
  tenant_id uuid not null references tenants (id),
  quantity integer not null default 0 check (quantity >= 0),
  updated_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id),
  customer_id uuid references profiles (id),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'shipped', 'cancelled')),
  total_cents integer not null check (total_cents >= 0),
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants (id),
  order_id uuid not null references orders (id) on delete cascade,
  variant_id uuid not null references product_variants (id),
  quantity integer not null check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0)
);

-- RLS ligado em todas as tabelas. Sem policy: anon e authenticated não leem nem escrevem.
alter table tenants enable row level security;
alter table profiles enable row level security;
alter table categories enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
alter table inventory enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- Tenant da loja Nova Vestes³ (uma loja só, mas tenant_id é obrigatório desde já).
insert into tenants (id, name) values
  ('18931a75-ca4a-482d-86d9-3ffda79610c5', 'Nova Vestes³');
