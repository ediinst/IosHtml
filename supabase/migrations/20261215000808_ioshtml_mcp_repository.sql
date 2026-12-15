create table if not exists public.ioshtml_mcp_tokens (
 id uuid primary key default gen_random_uuid(),
 token_hash text not null unique,
 token_prefix text not null,
 label text not null,
 scopes text[] not null default array['read']::text[],
 created_at timestamptz not null default now(),
 revoked_at timestamptz,
 last_used_at timestamptz,
 expires_at timestamptz,
 constraint ioshtml_mcp_tokens_scopes_check check (scopes <@ array['read','write','admin']::text[])
);
create index if not exists ioshtml_mcp_tokens_active_idx on public.ioshtml_mcp_tokens (created_at desc) where revoked_at is null;
alter table public.ioshtml_mcp_tokens enable row level security;
revoke all on table public.ioshtml_mcp_tokens from anon, authenticated;
grant all on table public.ioshtml_mcp_tokens to service_role;
create table if not exists public.ioshtml_mcp_audit (
 id bigint generated always as identity primary key,
 token_id uuid references public.ioshtml_mcp_tokens(id) on delete set null,
 tool_name text not null,
 project_id text,
 file_path text,
 outcome text not null default 'success',
 created_at timestamptz not null default now()
);
create index if not exists ioshtml_mcp_audit_created_idx on public.ioshtml_mcp_audit (created_at desc);
create index if not exists ioshtml_mcp_audit_project_idx on public.ioshtml_mcp_audit (project_id, created_at desc);
alter table public.ioshtml_mcp_audit enable row level security;
revoke all on table public.ioshtml_mcp_audit from anon, authenticated;
grant all on table public.ioshtml_mcp_audit to service_role;