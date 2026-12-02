-- ProcureFlow V2 foundation. Synthetic demo only.
-- Run once in the new dedicated Supabase project.
begin;
create table public.pf_v2_requests (
 id uuid primary key default gen_random_uuid(),
 workspace_owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
 title text not null check (char_length(title) between 1 and 200),
 category text not null check (category in ('software','services','goods')),
 estimated_value numeric(14,2) not null check (estimated_value >= 0),
 sensitive_information boolean not null default false,
 justification text not null default '',
 status text not null default 'Submitted' check (status in ('Submitted','Assigned','In Progress','Completed','Cancelled')),
 assigned_officer text,
 next_action text,
 follow_up_date date,
 requirements jsonb not null default '[]'::jsonb check (jsonb_typeof(requirements) = 'array'),
 activity jsonb not null default '[]'::jsonb check (jsonb_typeof(activity) = 'array'),
 created_at timestamptz not null default now()
);
create index pf_v2_requests_owner_idx on public.pf_v2_requests(workspace_owner);
alter table public.pf_v2_requests enable row level security;
revoke all on public.pf_v2_requests from public, anon, authenticated;
grant select, insert, update, delete on public.pf_v2_requests to authenticated;
create policy "workspace read" on public.pf_v2_requests for select to authenticated using ((select auth.uid()) = workspace_owner);
create policy "workspace create" on public.pf_v2_requests for insert to authenticated with check ((select auth.uid()) = workspace_owner);
create policy "workspace update" on public.pf_v2_requests for update to authenticated using ((select auth.uid()) = workspace_owner) with check ((select auth.uid()) = workspace_owner);
create policy "workspace delete" on public.pf_v2_requests for delete to authenticated using ((select auth.uid()) = workspace_owner);
commit;
-- Verify table and RLS settings:
select relname, relrowsecurity from pg_class where oid = 'public.pf_v2_requests'::regclass;
