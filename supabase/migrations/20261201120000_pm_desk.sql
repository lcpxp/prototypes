-- ------------------------------------------------------------------
-- 20261201120000_pm_desk.sql
--
-- The owner's PM desk (docs/PM-DESK.md):
--   * portal_owner and is_owner(): the owner as data, narrower than
--     is_admin(). The row is written from the single admin at the time;
--     if there is not exactly one admin, no row is written and the
--     owner must be set by hand.
--   * pm_projects and pm_actions, RLS on with no client policy and
--     client privileges revoked; pm_project and pm_action link types.
--   * pm_desk_counts() (integers, owner only) and pm_context() (service
--     connection only).
--   * 'private' rows in work_documents and work_notes, links with a pm_
--     end and the pm_ entity types read behind is_owner().
-- Mirrored in supabase/schema/00_core.sql, 60_pm_desk.sql and
-- supabase/policies.sql. Idempotent.
-- ------------------------------------------------------------------

create table if not exists public.portal_owner (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

insert into public.portal_owner (user_id)
select id from public.profiles
where role = 'admin'
  and (select count(*) from public.profiles where role = 'admin') = 1
on conflict do nothing;

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_admin() and exists (
    select 1 from public.portal_owner
    where user_id = (select auth.uid())
  );
$$;

revoke execute on function public.is_owner() from public, anon;
grant execute on function public.is_owner() to authenticated;

create table if not exists public.pm_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  status text not null default 'active'
    check (status in ('active', 'waiting', 'parked', 'done', 'dropped')),
  summary text,
  next_step text,
  people text[] not null default '{}',
  source_document_id uuid references public.work_documents (id) on delete set null,
  resolution text,
  resolved_at timestamptz,
  sort_order integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pm_projects_dropped_has_reason
    check (status <> 'dropped' or coalesce(btrim(resolution), '') <> '')
);

create table if not exists public.pm_actions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.pm_projects (id) on delete set null,
  kind text not null
    check (kind in ('email', 'teams', 'meeting', 'call', 'produce', 'decide', 'check', 'upload', 'deadline', 'other')),
  title text not null,
  who text[] not null default '{}',
  do_on date,
  due_on date,
  minutes integer check (minutes is null or minutes >= 0),
  draft text,
  notes text,
  status text not null default 'open'
    check (status in ('open', 'waiting', 'done', 'dropped')),
  resolution text,
  resolved_at timestamptz,
  sort_order integer not null default 100,
  source_document_id uuid references public.work_documents (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pm_actions_dropped_has_reason
    check (status <> 'dropped' or coalesce(btrim(resolution), '') <> '')
);

create index if not exists pm_projects_status_idx
  on public.pm_projects (status, sort_order);
create index if not exists pm_actions_status_idx
  on public.pm_actions (status, kind, due_on);
create index if not exists pm_actions_project_idx
  on public.pm_actions (project_id);

drop trigger if exists pm_projects_updated_at on public.pm_projects;
create trigger pm_projects_updated_at
  before update on public.pm_projects
  for each row execute function public.set_updated_at();

drop trigger if exists pm_actions_updated_at on public.pm_actions;
create trigger pm_actions_updated_at
  before update on public.pm_actions
  for each row execute function public.set_updated_at();

-- Stamp the closing date rather than trusting a caller to remember,
-- mirroring set_prototype_idea_resolution in 20_portal.sql. Both
-- tables close on 'done' or 'dropped'; reopening clears the date.
create or replace function public.set_pm_resolution()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.status in ('done', 'dropped') then
    if new.resolved_at is null then new.resolved_at := now(); end if;
  else
    new.resolved_at := null;
  end if;
  return new;
end;
$$;

drop trigger if exists pm_projects_resolution on public.pm_projects;
create trigger pm_projects_resolution
  before insert or update on public.pm_projects
  for each row execute function public.set_pm_resolution();

drop trigger if exists pm_actions_resolution on public.pm_actions;
create trigger pm_actions_resolution
  before insert or update on public.pm_actions
  for each row execute function public.set_pm_resolution();

-- ---------------------------------------------------------------
-- The desk joins the one graph. A project or action is an end of a
-- knowledge_links row like anything else: a project is 'about' or
-- 'relates_to' a work item, document, note or capability, and the
-- verbatim material behind it is a work_documents row tagged 'pm' and
-- 'private' with an 'about' link to the project. Project-to-action
-- containment stays as pm_actions.project_id, as parent_id does for
-- work items. Links with a pm_ end, and these two types, read behind
-- is_owner() (policies.sql); the page renderers skip a type the
-- registry does not name, so a pm_ end renders nowhere.
-- ---------------------------------------------------------------

insert into public.link_entity_types (key, table_name, label, sort_order) values
  ('pm_project', 'pm_projects', 'PM project', 200),
  ('pm_action',  'pm_actions',  'PM action',  210)
on conflict (key) do nothing;

-- ---------------------------------------------------------------
-- pm_desk_counts: the only way the browser learns anything about the
-- desk. SECURITY DEFINER because no role can read the tables; the
-- owner check is the first thing it does, and anyone else gets null.
-- The owner is is_owner() (policies.sql): an admin whose account is
-- the portal_owner row. The identity is data in the database, never in
-- this repo.
--
-- Integers only. No title, name, draft, date or id leaves this
-- function, and tests/checks/pm-desk.test.js holds that. "Today" is
-- the owner's calendar day in London, not the server's UTC date.
-- Overdue and due today count open and waiting actions; the kind
-- counts are open actions only. Grants live in policies.sql.
-- ---------------------------------------------------------------

create or replace function public.pm_desk_counts()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  today date := (now() at time zone 'Europe/London')::date;
begin
  if not coalesce(public.is_owner(), false) then
    return null;
  end if;
  return jsonb_build_object(
    'projects_active', (select count(*)::int from public.pm_projects where status = 'active'),
    'open_by_kind', jsonb_build_object(
      'email',    (select count(*)::int from public.pm_actions where status = 'open' and kind = 'email'),
      'teams',    (select count(*)::int from public.pm_actions where status = 'open' and kind = 'teams'),
      'meeting',  (select count(*)::int from public.pm_actions where status = 'open' and kind = 'meeting'),
      'call',     (select count(*)::int from public.pm_actions where status = 'open' and kind = 'call'),
      'produce',  (select count(*)::int from public.pm_actions where status = 'open' and kind = 'produce'),
      'decide',   (select count(*)::int from public.pm_actions where status = 'open' and kind = 'decide'),
      'check',    (select count(*)::int from public.pm_actions where status = 'open' and kind = 'check'),
      'upload',   (select count(*)::int from public.pm_actions where status = 'open' and kind = 'upload'),
      'deadline', (select count(*)::int from public.pm_actions where status = 'open' and kind = 'deadline'),
      'other',    (select count(*)::int from public.pm_actions where status = 'open' and kind = 'other')
    ),
    'due_today', (select count(*)::int from public.pm_actions
                  where status in ('open', 'waiting') and due_on = today),
    'overdue',   (select count(*)::int from public.pm_actions
                  where status in ('open', 'waiting') and due_on < today),
    'waiting',   (select count(*)::int from public.pm_actions where status = 'waiting')
  );
end;
$$;

-- ---------------------------------------------------------------
-- pm_context(project): the sessions' read of the desk, the PM analogue
-- of platform_context(). docs/PM-DESK.md is the protocol that calls it.
--
--   null  every open project (status, next step, people, open actions
--         by kind, stale flag), today's and overdue actions grouped by
--         kind with their drafts, the waiting list with chase dates,
--         and the open projects with no open action.
--   id    the project, all its actions (drafts included), its links
--         resolved to titles and statuses, and its linked documents,
--         newest first.
--
-- NOT security definer, and no client role may execute it (policies.sql):
-- only the service connection calls it, and that already reads every
-- row. A project is stale when nothing on it or its actions has
-- changed for 14 days.
-- ---------------------------------------------------------------

create or replace function public.pm_context(p_project uuid default null)
returns jsonb
language plpgsql
stable
set search_path = public
as $$
declare
  today date := (now() at time zone 'Europe/London')::date;
begin
  if p_project is null then
    return jsonb_build_object(
      'today', today,
      'projects', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', p.id, 'title', p.title, 'status', p.status,
          'next_step', p.next_step, 'people', p.people,
          'open_by_kind', coalesce((
            select jsonb_object_agg(k.kind, k.n)
            from (select a.kind, count(*) as n from public.pm_actions a
                  where a.project_id = p.id and a.status = 'open' group by a.kind) k
          ), '{}'::jsonb),
          'stale', greatest(p.updated_at, coalesce((
            select max(a.updated_at) from public.pm_actions a where a.project_id = p.id
          ), p.updated_at)) < now() - interval '14 days'
        ) order by p.sort_order, p.created_at)
        from public.pm_projects p
        where p.status not in ('done', 'dropped')
      ), '[]'::jsonb),
      'due', coalesce((
        select jsonb_object_agg(g.kind, g.actions)
        from (
          select a.kind, jsonb_agg(jsonb_build_object(
            'id', a.id, 'title', a.title, 'who', a.who, 'due_on', a.due_on,
            'do_on', a.do_on, 'minutes', a.minutes, 'draft', a.draft,
            'overdue', a.due_on < today,
            'project', (select p.title from public.pm_projects p where p.id = a.project_id)
          ) order by a.due_on, a.sort_order) as actions
          from public.pm_actions a
          where a.status = 'open'
            and (a.due_on <= today or a.do_on <= today)
          group by a.kind
        ) g
      ), '{}'::jsonb),
      'waiting', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', a.id, 'kind', a.kind, 'title', a.title, 'who', a.who,
          'chase_on', a.do_on, 'due_on', a.due_on, 'notes', a.notes,
          'project', (select p.title from public.pm_projects p where p.id = a.project_id)
        ) order by a.do_on nulls first, a.sort_order)
        from public.pm_actions a
        where a.status = 'waiting'
      ), '[]'::jsonb),
      'no_next_action', coalesce((
        select jsonb_agg(jsonb_build_object('id', p.id, 'title', p.title, 'status', p.status)
          order by p.sort_order)
        from public.pm_projects p
        where p.status = 'active'
          and not exists (select 1 from public.pm_actions a
                          where a.project_id = p.id and a.status = 'open')
      ), '[]'::jsonb)
    );
  end if;

  return (
    select jsonb_build_object(
      'today', today,
      'project', to_jsonb(p),
      'actions', coalesce((
        select jsonb_agg(to_jsonb(a) order by
          case a.status when 'open' then 0 when 'waiting' then 1 else 2 end,
          a.due_on nulls last, a.sort_order)
        from public.pm_actions a where a.project_id = p.id
      ), '[]'::jsonb),
      'links', coalesce((
        select jsonb_agg(jsonb_build_object(
          'link_id', g.id, 'reads', g.reads, 'kind', g.kind,
          'type', g.dst_type, 'id', g.dst_id, 'note', g.note,
          'confidence', g.confidence,
          'target', case g.dst_type
            when 'work_item' then (select jsonb_build_object('title', w.title,
              'horizon', w.horizon, 'status', w.status) from public.work_items w where w.id = g.dst_id)
            when 'document' then (select jsonb_build_object('title', d.title,
              'captured_on', d.captured_on, 'kind', d.kind) from public.work_documents d where d.id = g.dst_id)
            when 'note' then (select jsonb_build_object('title', left(n.body, 120),
              'kind', n.kind, 'status', n.status) from public.work_notes n where n.id = g.dst_id)
            when 'capability' then (select jsonb_build_object('title', c.title,
              'maturity', c.maturity) from public.product_capabilities c where c.id = g.dst_id)
            when 'pm_action' then (select jsonb_build_object('title', a.title,
              'status', a.status) from public.pm_actions a where a.id = g.dst_id)
            when 'pm_project' then (select jsonb_build_object('title', q.title,
              'status', q.status) from public.pm_projects q where q.id = g.dst_id)
          end
        ) order by g.family, g.kind)
        from public.knowledge_graph g
        where g.src_type = 'pm_project' and g.src_id = p.id
      ), '[]'::jsonb),
      'documents', coalesce((
        select jsonb_agg(jsonb_build_object('id', d.id, 'title', d.title,
          'captured_on', d.captured_on, 'summary', d.summary, 'tags', d.tags)
          order by d.captured_on desc nulls last, d.created_at desc)
        from public.work_documents d
        where exists (select 1 from public.knowledge_graph g
                      where g.src_type = 'pm_project' and g.src_id = p.id
                        and g.dst_type = 'document' and g.dst_id = d.id)
      ), '[]'::jsonb)
    )
    from public.pm_projects p
    where p.id = p_project
  );
end;
$$;

alter table public.portal_owner enable row level security;
alter table public.pm_projects  enable row level security;
alter table public.pm_actions   enable row level security;

revoke all on table public.portal_owner from anon, authenticated;
revoke all on table public.pm_projects  from anon, authenticated;
revoke all on table public.pm_actions   from anon, authenticated;

revoke execute on function public.set_pm_resolution() from public, anon, authenticated;
revoke execute on function public.pm_desk_counts() from public, anon;
grant execute on function public.pm_desk_counts() to authenticated;
-- pm_context() is the sessions' read of the desk, over the service
-- connection only. No client role may execute it.
revoke execute on function public.pm_context(uuid) from public, anon, authenticated;

drop policy if exists "work_documents: members read" on public.work_documents;
create policy "work_documents: members read" on public.work_documents
  for select to authenticated using ((select public.has_module_access('backlog')) and (not ('private' = any(tags)) or (select public.is_owner())));

drop policy if exists "work_notes: members read" on public.work_notes;
create policy "work_notes: members read" on public.work_notes
  for select to authenticated using ((select public.has_module_access('backlog')) and (not ('private' = any(tags)) or (select public.is_owner())));

drop policy if exists "knowledge_links: members read" on public.knowledge_links;
create policy "knowledge_links: members read" on public.knowledge_links
  for select to authenticated using ((select public.has_module_access('roadmap') or public.has_module_access('backlog')) and ((left(from_type, 3) <> 'pm_' and left(to_type, 3) <> 'pm_') or (select public.is_owner())));

drop policy if exists "link_entity_types: members read" on public.link_entity_types;
create policy "link_entity_types: members read" on public.link_entity_types
  for select to authenticated using ((select public.has_module_access('roadmap') or public.has_module_access('backlog')) and (left(key, 3) <> 'pm_' or (select public.is_owner())));

