-- SAM STORIES V5.0 HYBRID PLATFORM
-- Additive migration: preserves V4 tables/data. Review and apply in Supabase SQL Editor.
begin;

create extension if not exists pgcrypto;

-- Platform roles: never trust email/PIN checks performed only in the browser.
create table if not exists public.platform_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

create or replace function public.is_platform_admin()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists(select 1 from public.platform_admins where user_id = auth.uid()); $$;
revoke all on function public.is_platform_admin() from public;
grant execute on function public.is_platform_admin() to authenticated;

-- Social profiles and creator pages.
alter table public.profiles add column if not exists username text unique;
alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists role text not null default 'reader' check (role in ('reader','author'));
alter table public.profiles add column if not exists is_verified_author boolean not null default false;
alter table public.profiles add column if not exists updated_at timestamptz not null default now();

create table if not exists public.author_follows (
  follower_id uuid not null references auth.users(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, author_id),
  check (follower_id <> author_id)
);
create table if not exists public.story_follows (
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, story_id)
);
create table if not exists public.reading_lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.reading_list_items (
  list_id uuid not null references public.reading_lists(id) on delete cascade,
  story_id uuid not null references public.stories(id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key(list_id, story_id)
);
create table if not exists public.story_reviews (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references public.stories(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating smallint not null check(rating between 1 and 5),
  review text check(char_length(review) <= 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(story_id,user_id)
);
create table if not exists public.review_votes (
  review_id uuid not null references public.story_reviews(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  helpful boolean not null default true,
  created_at timestamptz not null default now(),
  primary key(review_id,user_id)
);

-- Community feed, posts, replies and moderation.
create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check(char_length(body) between 1 and 5000),
  story_id uuid references public.stories(id) on delete set null,
  visibility text not null default 'public' check(visibility in ('public','followers')),
  is_hidden boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.community_replies (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check(char_length(body) between 1 and 3000),
  created_at timestamptz not null default now()
);
create table if not exists public.community_reactions (
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reaction text not null default 'like' check(reaction in ('like','love','insightful')),
  created_at timestamptz not null default now(),
  primary key(post_id,user_id)
);
create table if not exists public.content_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  target_type text not null check(target_type in ('story','chapter','post','reply','review','profile')),
  target_id uuid not null,
  reason text not null check(char_length(reason) between 5 and 1500),
  status text not null default 'open' check(status in ('open','reviewing','resolved','dismissed')),
  reviewed_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique(reporter_id,target_type,target_id)
);

-- Notifications, analytics, achievements and publishing workflow.
create table if not exists public.user_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  kind text not null,
  title text not null,
  body text,
  link_url text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.story_drafts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null,
  synopsis text,
  cover_url text,
  scheduled_at timestamptz,
  status text not null default 'draft' check(status in ('draft','submitted','scheduled','published','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.draft_chapters (
  id uuid primary key default gen_random_uuid(),
  draft_id uuid not null references public.story_drafts(id) on delete cascade,
  chapter_number integer not null check(chapter_number > 0),
  title text not null,
  content text not null,
  created_at timestamptz not null default now(),
  unique(draft_id,chapter_number)
);
create table if not exists public.story_read_events (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  story_id uuid not null references public.stories(id) on delete cascade,
  chapter_id uuid references public.chapters(id) on delete set null,
  seconds_read integer not null default 0 check(seconds_read between 0 and 86400),
  created_at timestamptz not null default now()
);
create table if not exists public.user_achievements (
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_key text not null,
  unlocked_at timestamptz not null default now(),
  primary key(user_id,achievement_key)
);
create table if not exists public.user_reading_streaks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_streak integer not null default 0 check(current_streak >= 0),
  longest_streak integer not null default 0 check(longest_streak >= 0),
  last_read_date date
);

-- Bookstore product catalogue and entitlements. Payment completion is provider-confirmed only.
create table if not exists public.ebooks (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references auth.users(id) on delete set null,
  title text not null,
  description text,
  cover_url text,
  preview_url text,
  private_file_path text,
  price_tzs integer not null default 0 check(price_tzs >= 0),
  status text not null default 'draft' check(status in ('draft','pending','published','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.ebook_purchases (
  id uuid primary key default gen_random_uuid(),
  ebook_id uuid not null references public.ebooks(id) on delete restrict,
  user_id uuid not null references auth.users(id) on delete cascade,
  payment_reference text unique,
  amount_tzs integer not null check(amount_tzs >= 0),
  status text not null default 'pending' check(status in ('pending','paid','failed','refunded')),
  created_at timestamptz not null default now(),
  unique(ebook_id,user_id)
);
create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  reference text not null,
  payload jsonb not null default '{}'::jsonb,
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  unique(provider,provider_event_id)
);

-- Indices for feed, profiles, discovery and notifications.
create index if not exists idx_posts_created on public.community_posts(created_at desc) where is_hidden=false;
create index if not exists idx_notifications_user on public.user_notifications(user_id,created_at desc);
create index if not exists idx_stories_created on public.stories(created_at desc);
create index if not exists idx_reviews_story on public.story_reviews(story_id,created_at desc);
create index if not exists idx_drafts_author on public.story_drafts(author_id,updated_at desc);
create index if not exists idx_read_events_story on public.story_read_events(story_id,created_at desc);

-- Atomic, idempotent coin credit. Only service role may invoke after verified provider webhook.
create or replace function public.credit_verified_coin_payment(p_transaction_id uuid)
returns jsonb language plpgsql security definer set search_path=public
as $$
declare v_tx public.coin_transactions%rowtype;
begin
  select * into v_tx from public.coin_transactions where id=p_transaction_id for update;
  if not found then return jsonb_build_object('ok',false,'message','transaction_not_found'); end if;
  if v_tx.status='CREDITED' then return jsonb_build_object('ok',true,'already_credited',true); end if;
  if v_tx.status <> 'PENDING' then return jsonb_build_object('ok',false,'message','transaction_not_pending'); end if;
  update public.profiles set coins=coins+v_tx.coins_added where id=v_tx.user_id;
  update public.coin_transactions set status='CREDITED' where id=v_tx.id;
  return jsonb_build_object('ok',true,'coins_added',v_tx.coins_added);
end; $$;
revoke all on function public.credit_verified_coin_payment(uuid) from public, anon, authenticated;
grant execute on function public.credit_verified_coin_payment(uuid) to service_role;

-- Restrict old V4 broad policies. Public can read published catalogue; only admins manage it.
drop policy if exists "Authenticated manage stories" on public.stories;
drop policy if exists "Authenticated manage chapters" on public.chapters;
drop policy if exists "Anyone update comments" on public.comments;
drop policy if exists "Anyone post comments" on public.comments;
drop policy if exists "Public read admin chats" on public.admin_chats;
drop policy if exists "Anyone send admin chats" on public.admin_chats;
drop policy if exists "Anyone reply admin chats" on public.admin_chats;
drop policy if exists "Public read room chats" on public.readers_room_chats;
drop policy if exists "Anyone send room chats" on public.readers_room_chats;
drop policy if exists "Anyone reply room chats" on public.readers_room_chats;
drop policy if exists "Authenticated manage coming soon" on public.coming_soon_stories;
drop policy if exists "Authenticated manage ads" on public.ads;

create policy "Admins manage stories v5" on public.stories for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Admins manage chapters v5" on public.chapters for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Users create comments v5" on public.comments for insert to authenticated with check(user_id=auth.uid());
create policy "Admins moderate comments v5" on public.comments for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Admins manage coming soon v5" on public.coming_soon_stories for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Admins manage ads v5" on public.ads for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Private admin chats v5" on public.admin_chats for select to authenticated using(public.is_platform_admin());
create policy "Authenticated send admin chats v5" on public.admin_chats for insert to authenticated with check(true);
create policy "Admins manage admin chats v5" on public.admin_chats for update to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Authenticated room read v5" on public.readers_room_chats for select to authenticated using(true);
create policy "Authenticated room post v5" on public.readers_room_chats for insert to authenticated with check(true);
create policy "Owner or admin room update v5" on public.readers_room_chats for update to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());

-- Enable RLS on new tables.
do $$ declare t text; begin
  foreach t in array array['platform_admins','author_follows','story_follows','reading_lists','reading_list_items','story_reviews','review_votes','community_posts','community_replies','community_reactions','content_reports','user_notifications','story_drafts','draft_chapters','story_read_events','user_achievements','user_reading_streaks','ebooks','ebook_purchases','payment_events'] loop
    execute format('alter table public.%I enable row level security',t);
  end loop;
end $$;

-- Role table can only be managed through trusted SQL/service role.
create policy "Admins view own admin row" on public.platform_admins for select to authenticated using(user_id=auth.uid() or public.is_platform_admin());
drop policy if exists "Users update own profile" on public.profiles;
drop policy if exists "Users insert own profile" on public.profiles;
create policy "Admins manage profiles" on public.profiles for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create or replace function public.update_my_profile(p_username text,p_full_name text,p_bio text,p_avatar_url text default null)
returns boolean language plpgsql security definer set search_path=public
as $$ begin
  if auth.uid() is null then raise exception 'authentication_required'; end if;
  update public.profiles set username=nullif(lower(trim(p_username)),''),full_name=left(trim(p_full_name),80),bio=left(trim(p_bio),500),avatar_url=nullif(trim(p_avatar_url),''),updated_at=now() where id=auth.uid();
  return found;
end; $$;
revoke all on function public.update_my_profile(text,text,text,text) from public,anon;
grant execute on function public.update_my_profile(text,text,text,text) to authenticated;
create or replace view public.public_author_profiles as
select id,full_name,username,bio,avatar_url,role,is_verified_author,created_at from public.profiles;
grant select on public.public_author_profiles to anon,authenticated;
create policy "Author follows visible" on public.author_follows for select to authenticated using(true);
create policy "Users manage own author follows" on public.author_follows for all to authenticated using(follower_id=auth.uid()) with check(follower_id=auth.uid());
create policy "Story follows visible" on public.story_follows for select to authenticated using(user_id=auth.uid());
create policy "Users manage own story follows" on public.story_follows for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "Public reading lists visible" on public.reading_lists for select to authenticated using(user_id=auth.uid() or is_public);
create policy "Users manage own lists" on public.reading_lists for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "List items visible by list" on public.reading_list_items for select to authenticated using(exists(select 1 from public.reading_lists l where l.id=list_id and (l.user_id=auth.uid() or l.is_public)));
create policy "List owners manage items" on public.reading_list_items for all to authenticated using(exists(select 1 from public.reading_lists l where l.id=list_id and l.user_id=auth.uid())) with check(exists(select 1 from public.reading_lists l where l.id=list_id and l.user_id=auth.uid()));
create policy "Reviews public read" on public.story_reviews for select using(true);
create policy "Users manage own reviews" on public.story_reviews for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "Review votes visible" on public.review_votes for select to authenticated using(true);
create policy "Users manage own votes" on public.review_votes for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "Public posts read" on public.community_posts for select using(is_hidden=false);
create policy "Users create own posts" on public.community_posts for insert to authenticated with check(user_id=auth.uid());
create policy "Users update own posts" on public.community_posts for update to authenticated using(user_id=auth.uid() or public.is_platform_admin()) with check(user_id=auth.uid() or public.is_platform_admin());
create policy "Users delete own posts or admin" on public.community_posts for delete to authenticated using(user_id=auth.uid() or public.is_platform_admin());
create policy "Replies public read" on public.community_replies for select using(true);
create policy "Users create replies" on public.community_replies for insert to authenticated with check(user_id=auth.uid());
create policy "Owners or admins manage replies" on public.community_replies for update to authenticated using(user_id=auth.uid() or public.is_platform_admin()) with check(user_id=auth.uid() or public.is_platform_admin());
create policy "Reactions visible" on public.community_reactions for select using(true);
create policy "Users manage reactions" on public.community_reactions for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "Users create reports" on public.content_reports for insert to authenticated with check(reporter_id=auth.uid());
create policy "Users see own reports admins see all" on public.content_reports for select to authenticated using(reporter_id=auth.uid() or public.is_platform_admin());
create policy "Admins manage reports" on public.content_reports for update to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Users read own notifications" on public.user_notifications for select to authenticated using(user_id=auth.uid());
create or replace function public.mark_my_notifications_read()
returns integer language plpgsql security definer set search_path=public
as $$ declare n integer; begin
  if auth.uid() is null then raise exception 'authentication_required'; end if;
  update public.user_notifications set read_at=now() where user_id=auth.uid() and read_at is null;
  get diagnostics n=row_count; return n;
end; $$;
revoke all on function public.mark_my_notifications_read() from public,anon;
grant execute on function public.mark_my_notifications_read() to authenticated;
create policy "Admins create notifications" on public.user_notifications for insert to authenticated with check(public.is_platform_admin());
create policy "Authors read own drafts" on public.story_drafts for select to authenticated using(author_id=auth.uid() or public.is_platform_admin());
create policy "Authors create drafts" on public.story_drafts for insert to authenticated with check(author_id=auth.uid() and status='draft');
create policy "Authors edit draft content only" on public.story_drafts for update to authenticated using(author_id=auth.uid() and status in ('draft','submitted')) with check(author_id=auth.uid() and status in ('draft','submitted'));
create policy "Admins manage all drafts" on public.story_drafts for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Draft owners read chapters" on public.draft_chapters for select to authenticated using(exists(select 1 from public.story_drafts d where d.id=draft_id and (d.author_id=auth.uid() or public.is_platform_admin())));
create policy "Draft owners create chapters" on public.draft_chapters for insert to authenticated with check(exists(select 1 from public.story_drafts d where d.id=draft_id and d.author_id=auth.uid() and d.status='draft'));
create policy "Draft owners update chapters" on public.draft_chapters for update to authenticated using(exists(select 1 from public.story_drafts d where d.id=draft_id and d.author_id=auth.uid() and d.status='draft')) with check(exists(select 1 from public.story_drafts d where d.id=draft_id and d.author_id=auth.uid() and d.status='draft'));
create policy "Admins manage draft chapters" on public.draft_chapters for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Users create read events" on public.story_read_events for insert to authenticated with check(user_id=auth.uid());
create policy "Users read own events admins read all" on public.story_read_events for select to authenticated using(user_id=auth.uid() or public.is_platform_admin());
create policy "Users read own achievements" on public.user_achievements for select to authenticated using(user_id=auth.uid());
create policy "Users read own streak" on public.user_reading_streaks for select to authenticated using(user_id=auth.uid());
create policy "Published ebooks public read" on public.ebooks for select using(status='published');
create policy "Authors read own ebooks" on public.ebooks for select to authenticated using(author_id=auth.uid() or public.is_platform_admin());
create policy "Authors create draft ebooks" on public.ebooks for insert to authenticated with check(author_id=auth.uid() and status='draft');
create policy "Authors edit draft ebooks" on public.ebooks for update to authenticated using(author_id=auth.uid() and status in ('draft','pending')) with check(author_id=auth.uid() and status in ('draft','pending'));
create policy "Admins manage ebooks" on public.ebooks for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Users read own purchases" on public.ebook_purchases for select to authenticated using(user_id=auth.uid() or public.is_platform_admin());
create or replace function public.create_ebook_purchase_intent(p_ebook_id uuid)
returns jsonb language plpgsql security definer set search_path=public
as $$ declare v_user uuid:=auth.uid(); v_price integer; v_purchase public.ebook_purchases%rowtype;
begin
  if v_user is null then raise exception 'authentication_required'; end if;
  select price_tzs into v_price from public.ebooks where id=p_ebook_id and status='published';
  if v_price is null then return jsonb_build_object('ok',false,'message','ebook_not_available'); end if;
  select * into v_purchase from public.ebook_purchases where ebook_id=p_ebook_id and user_id=v_user;
  if found and v_purchase.status='paid' then
    return jsonb_build_object('ok',true,'purchase_id',v_purchase.id,'amount_tzs',v_purchase.amount_tzs,'status','paid');
  end if;
  insert into public.ebook_purchases(ebook_id,user_id,amount_tzs,status) values(p_ebook_id,v_user,v_price,'pending')
  on conflict(ebook_id,user_id) do update set amount_tzs=excluded.amount_tzs,status='pending'
  returning * into v_purchase;
  return jsonb_build_object('ok',true,'purchase_id',v_purchase.id,'amount_tzs',v_purchase.amount_tzs,'status',v_purchase.status);
end; $$;
revoke all on function public.create_ebook_purchase_intent(uuid) from public,anon;
grant execute on function public.create_ebook_purchase_intent(uuid) to authenticated;
create policy "Admins view payment events" on public.payment_events for select to authenticated using(public.is_platform_admin());


-- Lock down legacy tables that were created after the V4 RLS block.
alter table public.unlocked_pdfs enable row level security;
alter table public.author_submissions enable row level security;
alter table public.withdrawal_requests enable row level security;
create policy "Users read own unlocked PDFs v5" on public.unlocked_pdfs for select to authenticated using(user_id=auth.uid());
create policy "Admins manage unlocked PDFs v5" on public.unlocked_pdfs for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Admins manage author submissions v5" on public.author_submissions for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());
create policy "Admins manage withdrawal requests v5" on public.withdrawal_requests for all to authenticated using(public.is_platform_admin()) with check(public.is_platform_admin());

-- Never trust a browser-supplied PDF price. Read the current price from the story row.
create or replace function public.unlock_pdf_with_coins(p_story_id uuid, p_coins integer default null)
returns jsonb language plpgsql security definer set search_path=public
as $$
declare v_user uuid:=auth.uid(); v_price integer; v_balance integer;
begin
  if v_user is null then return jsonb_build_object('ok',false,'message','authentication_required'); end if;
  if exists(select 1 from public.unlocked_pdfs where user_id=v_user and story_id=p_story_id) then
    return jsonb_build_object('ok',true,'already_unlocked',true);
  end if;
  select pdf_unlock_coins into v_price from public.stories where id=p_story_id;
  if v_price is null then return jsonb_build_object('ok',false,'message','story_not_found'); end if;
  if v_price<=0 then v_price:=0; end if;
  select coins into v_balance from public.profiles where id=v_user for update;
  if v_balance is null or v_balance<v_price then return jsonb_build_object('ok',false,'message','insufficient_coins'); end if;
  update public.profiles set coins=coins-v_price where id=v_user;
  insert into public.unlocked_pdfs(user_id,story_id) values(v_user,p_story_id) on conflict do nothing;
  return jsonb_build_object('ok',true,'remaining_coins',v_balance-v_price);
end; $$;
revoke all on function public.unlock_pdf_with_coins(uuid,integer) from public,anon;
grant execute on function public.unlock_pdf_with_coins(uuid,integer) to authenticated;

-- Disable direct client-issued ad rewards. Re-enable only behind a verified ad-provider callback.
revoke all on function public.credit_ad_reward(integer) from public,anon,authenticated;

commit;

-- BOOTSTRAP ADMIN (run separately after the admin account has signed up):
-- insert into public.platform_admins(user_id)
-- select id from auth.users where lower(email)=lower('YOUR_ADMIN_EMAIL');
-- Do not insert a public PIN or expose the service-role key in frontend code.
