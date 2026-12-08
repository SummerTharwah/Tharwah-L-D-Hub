-- Tharwah L&D Hub: database, access rules and file storage
-- Run once in Supabase: SQL Editor > New query > paste > Run.

-- 1) People and roles ---------------------------------------------------
create table if not exists public.people (
  id     text primary key,
  name   text not null,
  email  text unique,
  role   text not null check (role in ('lead','member','viewer','guest')),
  active boolean not null default true
);

-- Who is signed in, and what role they have.
-- Team members are listed in people. Anyone else with a Tharwah email is a guest (Ideas Hub only).
create or replace function public.my_email() returns text
language sql stable as $$ select lower(coalesce(auth.jwt() ->> 'email','')) $$;

create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select coalesce(
    -- Management (viewer) has the same access as the team lead
    (select case when role = 'viewer' then 'lead' else role end from people where lower(email) = my_email() and active limit 1),
    case when my_email() ~ '@tharwah\.(edu\.sa|net)$' then 'guest' else null end)
$$;

create or replace function public.my_pid() returns text
language sql stable security definer set search_path = public as $$
  select id from people where lower(email) = my_email() and active limit 1
$$;

alter table public.people enable row level security;
drop policy if exists people_read on public.people;
create policy people_read on public.people for select to authenticated
  using (my_role() in ('lead','member','viewer') or lower(email) = my_email());
drop policy if exists people_write on public.people;
create policy people_write on public.people for all to authenticated
  using (my_role() = 'lead') with check (my_role() = 'lead');

-- 2) Everything the Hub stores --------------------------------------------
-- kind: tasks, discovery, proposals, projects, candidates, interviews, ideas, tools, notes, settings
create table if not exists public.items (
  kind       text not null,
  id         text not null,
  data       jsonb not null,
  owner      text,
  updated_at timestamptz not null default now(),
  updated_by text default public.my_email(),
  primary key (kind, id)
);

alter table public.items enable row level security;

drop policy if exists items_read on public.items;
create policy items_read on public.items for select to authenticated using (
  my_role() in ('lead','member','viewer')
  or (my_role() = 'guest' and kind in ('ideas','settings'))
);

drop policy if exists items_insert on public.items;
create policy items_insert on public.items for insert to authenticated with check (
  my_role() = 'lead'
  or (my_role() = 'member' and kind in ('discovery','interviews','ideas','notes','candidates','tasks','projects'))
  or (my_role() = 'viewer' and kind in ('ideas','notes'))
  or (my_role() = 'guest'  and kind = 'ideas')
);

drop policy if exists items_update on public.items;
create policy items_update on public.items for update to authenticated using (
  my_role() = 'lead'
  or (my_role() = 'member' and (kind in ('candidates','interviews','discovery') or owner = my_pid()))
  or (kind = 'notes' and owner = my_pid())
) with check (
  my_role() = 'lead'
  or (my_role() = 'member' and (kind in ('candidates','interviews','discovery') or owner = my_pid()))
  or (kind = 'notes' and owner = my_pid())
);

drop policy if exists items_delete on public.items;
create policy items_delete on public.items for delete to authenticated using (
  my_role() = 'lead' or (kind = 'notes' and owner = my_pid())
);

-- 3) Applications from the public expert registration form --------------
-- Applicants can only send. Nobody outside the team can read anything.
create table if not exists public.applications (
  id         uuid primary key default gen_random_uuid(),
  data       jsonb not null check (length(data::text) < 200000),
  created_at timestamptz not null default now(),
  imported   boolean not null default false
);
alter table public.applications enable row level security;

drop policy if exists apps_insert on public.applications;
create policy apps_insert on public.applications for insert to anon, authenticated
  with check (imported = false);
drop policy if exists apps_read on public.applications;
create policy apps_read on public.applications for select to authenticated
  using (my_role() in ('lead','member','viewer'));
drop policy if exists apps_update on public.applications;
create policy apps_update on public.applications for update to authenticated
  using (my_role() in ('lead','member')) with check (my_role() in ('lead','member'));

-- 4) File storage --------------------------------------------------------
insert into storage.buckets (id, name, public) values ('files','files',false) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('cvs','cvs',false) on conflict (id) do nothing;

drop policy if exists files_read on storage.objects;
create policy files_read on storage.objects for select to authenticated using (
  (bucket_id = 'files' and (public.my_role() in ('lead','member','viewer') or (public.my_role() = 'guest' and name like 'ideas/%')))
  or (bucket_id = 'cvs' and public.my_role() in ('lead','member','viewer'))
);
drop policy if exists files_write on storage.objects;
create policy files_write on storage.objects for insert to authenticated with check (
  bucket_id = 'files' and (public.my_role() in ('lead','member') or (public.my_role() in ('viewer','guest') and name like 'ideas/%'))
);
drop policy if exists files_change on storage.objects;
create policy files_change on storage.objects for update to authenticated using (bucket_id = 'files' and public.my_role() in ('lead','member'));
drop policy if exists files_remove on storage.objects;
create policy files_remove on storage.objects for delete to authenticated using (bucket_id = 'files' and public.my_role() = 'lead');
drop policy if exists cv_upload on storage.objects;
create policy cv_upload on storage.objects for insert to anon, authenticated with check (bucket_id = 'cvs' and name like 'applications/%');

-- 5) The first team members ----------------------------------------------
insert into public.people (id, name, email, role, active) values
  ('u1','Summer','summer.sobhy@tharwah.edu.sa','lead',true),
  ('u4','Dr. Magdi Sayed','magdi.sayed@tharwah.edu.sa','viewer',true)
on conflict (id) do nothing;

-- 6) Table access for the API (rows are still filtered by the rules above)
grant select, insert, update, delete on public.people to authenticated;
grant select, insert, update, delete on public.items to authenticated;
grant insert on public.applications to anon, authenticated;
grant select, update on public.applications to authenticated;

-- 7) Keepalive: a tiny public read so the scheduled ping touches the database
create or replace function public.ping() returns text language sql stable as $$ select 'ok' $$;
grant execute on function public.ping() to anon;

-- Access is not team membership: people with team = false can sign in with their role
-- but are not listed in Team Overview or the owner and interviewer lists.
alter table public.people add column if not exists team boolean not null default true;
