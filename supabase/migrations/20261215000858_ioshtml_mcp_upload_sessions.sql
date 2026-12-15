create table if not exists public.ioshtml_mcp_uploads (
 id text primary key,
 project_id text not null,
 token_id uuid references public.ioshtml_mcp_tokens(id) on delete set null,
 name text not null,
 entry text,
 base_revision integer not null default 0,
 files jsonb not null,
 status text not null default 'pending',
 created_at timestamptz not null default now(),
 expires_at timestamptz not null,
 constraint ioshtml_mcp_uploads_status_check check (status in ('pending','committed','aborted'))
);
create index if not exists ioshtml_mcp_uploads_expiry_idx on public.ioshtml_mcp_uploads (expires_at) where status='pending';
alter table public.ioshtml_mcp_uploads enable row level security;
revoke all on table public.ioshtml_mcp_uploads from anon, authenticated;
grant all on table public.ioshtml_mcp_uploads to service_role;