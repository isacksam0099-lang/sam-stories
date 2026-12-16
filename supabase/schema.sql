-- SAM STORY V4 CLOUD SCHEMA
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  email text,
  coins integer default 100 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.stories (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  author text default 'Samson Isack' not null,
  category text not null,
  cover_url text,
  synopsis text,
  likes integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.chapters (
  id uuid default gen_random_uuid() primary key,
  story_id uuid references public.stories on delete cascade not null,
  chapter_number integer not null,
  title text not null,
  price_coins integer default 0 not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.unlocked_chapters (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  chapter_id uuid references public.chapters on delete cascade not null,
  unlocked_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, chapter_id)
);

create table if not exists public.coin_transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  coins_added integer not null,
  amount_tzs integer not null,
  phone text,
  network text,
  provider_ref text,
  status text default 'COMPLETED' not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.comments (
  id uuid default gen_random_uuid() primary key,
  story_id uuid references public.stories on delete cascade not null,
  user_id uuid references auth.users on delete set null,
  user_name text not null,
  body text not null,
  admin_reply text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.coming_soon_stories (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text not null,
  eta text default 'Inakuja Hivi Karibuni',
  note text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.ads (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  sponsor text default 'SAM STORY Ads',
  reward_coins integer default 5 not null,
  creator_revenue_tzs integer default 50 not null,
  summary text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.admin_chats (
  id uuid default gen_random_uuid() primary key,
  sender_name text not null,
  message text not null,
  admin_reply text,
  unread_for_admin boolean default true not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.readers_room_chats (
  id uuid default gen_random_uuid() primary key,
  sender_name text not null,
  message text not null,
  admin_reply text,
  unread_for_admin boolean default true not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, coins)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    100
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.unlock_chapter_with_coins(p_chapter_id uuid)
returns jsonb as $$
declare
  v_user_id uuid := auth.uid();
  v_price integer;
  v_balance integer;
begin
  if v_user_id is null then
    return jsonb_build_object('ok', false, 'message', 'Tafadhali ingia kwenye akaunti.');
  end if;

  if exists (select 1 from public.unlocked_chapters where user_id = v_user_id and chapter_id = p_chapter_id) then
    return jsonb_build_object('ok', true, 'already_unlocked', true);
  end if;

  select price_coins into v_price from public.chapters where id = p_chapter_id;
  if v_price is null then
    return jsonb_build_object('ok', false, 'message', 'Sura haikupatikana.');
  end if;

  if v_price <= 0 then
    insert into public.unlocked_chapters (user_id, chapter_id) values (v_user_id, p_chapter_id) on conflict do nothing;
    return jsonb_build_object('ok', true);
  end if;

  select coins into v_balance from public.profiles where id = v_user_id for update;
  if v_balance is null or v_balance < v_price then
    return jsonb_build_object('ok', false, 'message', 'Salio la Coins halitoshi.');
  end if;

  update public.profiles set coins = coins - v_price where id = v_user_id;
  insert into public.unlocked_chapters (user_id, chapter_id) values (v_user_id, p_chapter_id) on conflict do nothing;

  return jsonb_build_object('ok', true, 'remaining_coins', v_balance - v_price);
end;
$$ language plpgsql security definer;

create or replace function public.credit_ad_reward(p_coins integer)
returns jsonb as $$
declare
  v_user_id uuid := auth.uid();
  v_bal integer;
begin
  if v_user_id is null then
    return jsonb_build_object('ok', false);
  end if;
  update public.profiles set coins = coins + greatest(0, p_coins) where id = v_user_id returning coins into v_bal;
  return jsonb_build_object('ok', true, 'balance', v_bal);
end;
$$ language plpgsql security definer;

create or replace function public.unlock_theme_with_coins(p_coins integer)
returns jsonb as $$
declare
  v_user_id uuid := auth.uid();
  v_bal integer;
begin
  if v_user_id is null then
    return jsonb_build_object('ok', false, 'message', 'Ingia kwenye akaunti.');
  end if;
  select coins into v_bal from public.profiles where id = v_user_id for update;
  if v_bal is null or v_bal < p_coins then
    return jsonb_build_object('ok', false, 'message', 'Salio halitoshi.');
  end if;
  update public.profiles set coins = coins - p_coins where id = v_user_id returning coins into v_bal;
  return jsonb_build_object('ok', true, 'balance', v_bal);
end;
$$ language plpgsql security definer;

insert into storage.buckets (id, name, public)
values ('story-covers', 'story-covers', true)
on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.stories enable row level security;
alter table public.chapters enable row level security;
alter table public.unlocked_chapters enable row level security;
alter table public.coin_transactions enable row level security;
alter table public.comments enable row level security;
alter table public.coming_soon_stories enable row level security;
alter table public.ads enable row level security;
alter table public.admin_chats enable row level security;
alter table public.readers_room_chats enable row level security;

create policy "Public read stories" on public.stories for select using (true);
create policy "Authenticated manage stories" on public.stories for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Public read chapters" on public.chapters for select using (true);
create policy "Authenticated manage chapters" on public.chapters for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users read own unlocks" on public.unlocked_chapters for select using (auth.uid() = user_id);
create policy "Users read own transactions" on public.coin_transactions for select using (auth.uid() = user_id);
create policy "Public read comments" on public.comments for select using (true);
create policy "Anyone post comments" on public.comments for insert with check (true);
create policy "Anyone update comments" on public.comments for update using (true);
create policy "Public read coming soon" on public.coming_soon_stories for select using (true);
create policy "Authenticated manage coming soon" on public.coming_soon_stories for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Public read ads" on public.ads for select using (true);
create policy "Authenticated manage ads" on public.ads for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Public read admin chats" on public.admin_chats for select using (true);
create policy "Anyone send admin chats" on public.admin_chats for insert with check (true);
create policy "Anyone reply admin chats" on public.admin_chats for update using (true);
create policy "Public read room chats" on public.readers_room_chats for select using (true);
create policy "Anyone send room chats" on public.readers_room_chats for insert with check (true);
create policy "Anyone reply room chats" on public.readers_room_chats for update using (true);


-- Added in V4.1: PDF Unlock Pricing & Author Paid Submissions
alter table public.stories add column if not exists pdf_unlock_coins integer default 30 not null;
alter table public.stories add column if not exists pdf_file_name text;
alter table public.stories add column if not exists pdf_file_url text;

create table if not exists public.unlocked_pdfs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  story_id uuid references public.stories on delete cascade not null,
  unlocked_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, story_id)
);

create table if not exists public.author_submissions (
  id uuid default gen_random_uuid() primary key,
  author_name text not null,
  author_email text not null,
  title text not null,
  category text not null,
  synopsis text,
  chapter_content text not null,
  pay_method text not null,
  paid_tzs integer not null,
  status text default 'PAID_SUBMITTED' not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create or replace function public.unlock_pdf_with_coins(p_story_id uuid, p_coins integer)
returns jsonb as $$
declare
  v_user_id uuid := auth.uid();
  v_bal integer;
begin
  if v_user_id is null then
    return jsonb_build_object('ok', false, 'message', 'Tafadhali ingia kwenye akaunti.');
  end if;
  if exists (select 1 from public.unlocked_pdfs where user_id = v_user_id and story_id = p_story_id) then
    return jsonb_build_object('ok', true, 'already_unlocked', true);
  end if;
  select coins into v_bal from public.profiles where id = v_user_id for update;
  if v_bal is null or v_bal < p_coins then
    return jsonb_build_object('ok', false, 'message', 'Salio halitoshi kufungua PDF.');
  end if;
  update public.profiles set coins = coins - p_coins where id = v_user_id;
  insert into public.unlocked_pdfs (user_id, story_id) values (v_user_id, p_story_id) on conflict do nothing;
  return jsonb_build_object('ok', true, 'remaining_coins', v_bal - p_coins);
end;
$$ language plpgsql security definer;


-- Added in V4.9: Story Status, Full Story Bundle & Author Withdrawals
alter table public.stories add column if not exists status text default 'Ongoing' not null;
alter table public.stories add column if not exists bundle_coins integer default 60 not null;

create table if not exists public.withdrawal_requests (
  id uuid default gen_random_uuid() primary key,
  author_name text not null,
  author_email text not null,
  amount_tzs integer not null,
  method text not null,
  account_number text not null,
  status text default 'PENDING' not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
