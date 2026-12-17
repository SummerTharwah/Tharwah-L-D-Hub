-- أثر (Ideas Hub) public page: ideas.html
-- Anyone with a Tharwah email (@tharwah.edu.sa or @tharwah.net) can share ideas and follow their own,
-- with no password. The page never reads the items table directly. It only calls these three functions:
--   ideas_public()          numbers only: status, team and date of each idea, plus the monthly winners
--   ideas_mine(email)       the ideas shared from that email (title, status, review note)
--   idea_submit(email,data) adds a new idea as "Submitted" and notifies Summer in the Hub
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.

create or replace function public.ideas_public() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'ideas', coalesce((select jsonb_agg(jsonb_build_object(
        'id', i.id, 'no', (i.data->>'no')::int, 'status', i.data->>'status',
        'team', i.data->>'team', 'date', i.data->>'date'))
      from items i where i.kind = 'ideas'), '[]'::jsonb),
    'iotm', coalesce((select data from items where kind = 'settings' and id = 'iotm'), '{}'::jsonb),
    'winners', coalesce((select jsonb_object_agg(i.id, jsonb_build_object(
        'title', i.data->>'title', 'name', i.data->>'name', 'team', i.data->>'team'))
      from items i
      where i.kind = 'ideas'
        and i.id in (select w.value from items s, jsonb_each_text(s.data) w
                     where s.kind = 'settings' and s.id = 'iotm')), '{}'::jsonb));
$$;

create or replace function public.ideas_mine(p_email text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', i.id, 'no', (i.data->>'no')::int, 'title', i.data->>'title', 'status', i.data->>'status',
      'date', i.data->>'date', 'note', i.data->>'note', 'name', i.data->>'name', 'team', i.data->>'team')
    order by (i.data->>'no')::int desc), '[]'::jsonb)
  from items i
  where i.kind = 'ideas'
    and lower(trim(p_email)) ~ '^[^@\s]+@tharwah\.(edu\.sa|net)$'
    and (i.data->>'by' = 'g:' || lower(trim(p_email))
         or lower(i.data->>'email') = lower(trim(p_email))
         or i.data->>'by' in (select id from people where lower(email) = lower(trim(p_email))));
$$;

create or replace function public.idea_submit(p_email text, p_data jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  e text := lower(trim(p_email));
  today text := to_char((now() at time zone 'Asia/Riyadh')::date, 'YYYY-MM-DD');
  n int; nid text; d jsonb; recent int;
begin
  if e !~ '^[^@\s]+@tharwah\.(edu\.sa|net)$' then
    raise exception 'Please use your Tharwah email.';
  end if;
  if coalesce(trim(p_data->>'title'), '') = '' or coalesce(trim(p_data->>'name'), '') = ''
     or coalesce(trim(p_data->>'team'), '') = '' then
    raise exception 'Please fill in your name, your team and the idea title.';
  end if;
  if length(p_data::text) > 20000 then
    raise exception 'The idea is too long.';
  end if;
  select count(*) into recent from items
    where kind = 'ideas' and lower(data->>'email') = e and data->>'date' = today;
  if recent >= 10 then
    raise exception 'You have shared 10 ideas today. Please try again tomorrow.';
  end if;

  perform pg_advisory_xact_lock(hashtext('ideas_no'));
  select coalesce(max((data->>'no')::int), 0) + 1 into n from items where kind = 'ideas';
  nid := 'i' || substr(md5(random()::text || clock_timestamp()::text), 1, 10);

  d := (select coalesce(jsonb_object_agg(key, value), '{}'::jsonb) from jsonb_each(p_data)
        where key in ('name','team','cat','title','problem','desc','ben','benOther','imp','impOther','nov','eff','need','link'))
       || jsonb_build_object('id', nid, 'no', n, 'date', today, 'status', 'Submitted',
                             'by', 'g:' || e, 'email', e, 'files', '[]'::jsonb);
  insert into items (kind, id, data, owner, updated_at, updated_by)
    values ('ideas', nid, d, 'g:' || e, now(), e);

  -- Notification for the team lead in the Hub
  insert into items (kind, id, data, owner, updated_at, updated_by)
    values ('notes', 'n' || substr(md5(nid), 1, 10), jsonb_build_object(
      'nid', 'n' || substr(md5(nid), 1, 10), 'to', 'u1',
      't', 'New idea #' || n || ': ' || (p_data->>'title'),
      's', (p_data->>'name') || ', ' || (p_data->>'team'),
      'tab', 'ideas', 'k', 'idea', 'id', null, 'ic', 'ideas',
      'at', to_char(now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), 'read', false),
      'u1', now(), e);

  return jsonb_build_object('id', nid, 'no', n);
end $$;

grant execute on function public.ideas_public() to anon, authenticated;
grant execute on function public.ideas_mine(text) to anon, authenticated;
grant execute on function public.idea_submit(text, jsonb) to anon, authenticated;
