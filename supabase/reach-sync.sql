-- Sends new "Get alerts" sign-ups to Hostinger Reach.
-- Run in Supabase > SQL Editor, ONE STEP AT A TIME.
-- Never save your real API key into this file.

-- ============================== STEP 1: store the API key (run once)
create extension if not exists pg_net;

select vault.create_secret('PASTE_API_KEY_HERE', 'reach_api_key');

-- ============================== STEP 2: ask Hostinger for your profile ID
select net.http_get(
  url := 'https://developers.hostinger.com/api/reach/v1/profiles',
  headers := jsonb_build_object(
    'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'reach_api_key')
  )
);

-- ============================== STEP 3: wait 10 seconds, then read the answer
-- status_code should be 200. Copy the profile "uuid" from content.
select status_code, content from net._http_response order by id desc limit 1;

-- ============================== STEP 4: store the profile ID (run once)
select vault.create_secret('PASTE_PROFILE_UUID_HERE', 'reach_profile_uuid');

-- ============================== STEP 5: switch on the automatic sync
create or replace function public.send_to_reach(p_email text, p_level text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  api_key text;
  profile text;
begin
  select decrypted_secret into api_key from vault.decrypted_secrets where name = 'reach_api_key';
  select decrypted_secret into profile from vault.decrypted_secrets where name = 'reach_profile_uuid';

  perform net.http_post(
    url := 'https://developers.hostinger.com/api/reach/v1/profiles/' || profile || '/contacts',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || api_key,
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object(
      'email', p_email,
      'note', 'Study level: ' || coalesce(nullif(p_level, ''), 'All levels')
    )
  );
end;
$$;

-- Only the database itself may call it, not website visitors.
revoke all on function public.send_to_reach(text, text) from public, anon, authenticated;

create or replace function public.subscriber_to_reach()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.send_to_reach(new.email, new.study_level);
  return new;
exception when others then
  -- A Reach problem must never stop someone subscribing.
  raise warning 'Reach sync failed: %', sqlerrm;
  return new;
end;
$$;

drop trigger if exists subscriber_to_reach on public.subscribers;
create trigger subscriber_to_reach
  after insert on public.subscribers
  for each row execute function public.subscriber_to_reach();

-- ============================== STEP 6: send your current subscribers (run once)
select public.send_to_reach(email, study_level)
from public.subscribers
where email <> 'research.fellow@berkeley.edu';  -- delete this line to include it

-- ============================== CHECK: 200 means Reach accepted it
select status_code, content, created from net._http_response order by id desc limit 10;
