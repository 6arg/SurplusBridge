create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('donor', 'charity')),
  org_name text not null,
  location text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid not null references public.profiles(id) on delete cascade,
  donor_name text not null,
  title text not null,
  description text not null default '',
  category text not null check (category in ('produce', 'bakery', 'prepared', 'dairy', 'pantry')),
  quantity numeric(12, 2) not null check (quantity > 0),
  unit text not null check (unit in ('kg', 'portions', 'boxes', 'bags', 'items')),
  area text not null,
  pickup_location text not null,
  pickup_start timestamptz not null,
  pickup_end timestamptz not null,
  expiry_date date not null,
  allergens text not null default '',
  storage_notes text not null default '',
  image_path text,
  status text not null default 'available' check (status in ('available', 'coordinating', 'received', 'cancelled', 'expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint donations_pickup_window_valid check (pickup_end >= pickup_start)
);

create table if not exists public.donation_requests (
  id uuid primary key default gen_random_uuid(),
  donation_id uuid not null references public.donations(id) on delete cascade,
  charity_id uuid not null references public.profiles(id) on delete cascade,
  charity_name text not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (donation_id, charity_id)
);

create table if not exists public.charity_food (
  id uuid primary key default gen_random_uuid(),
  source_donation_id uuid not null unique references public.donations(id) on delete restrict,
  charity_id uuid not null references public.profiles(id) on delete cascade,
  charity_name text not null,
  title text not null,
  description text not null default '',
  category text not null check (category in ('produce', 'bakery', 'prepared', 'dairy', 'pantry')),
  quantity numeric(12, 2) not null check (quantity > 0),
  unit text not null check (unit in ('kg', 'portions', 'boxes', 'bags', 'items')),
  area text not null,
  expiry_date date not null,
  allergens text not null default '',
  storage_notes text not null default '',
  image_path text,
  status text not null default 'available' check (status in ('available', 'fulfilled', 'paused', 'expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.recipient_requests (
  id uuid primary key default gen_random_uuid(),
  charity_food_id uuid not null references public.charity_food(id) on delete cascade,
  charity_id uuid not null references public.profiles(id) on delete cascade,
  phone text not null check (char_length(phone) between 3 and 40),
  area text not null check (char_length(area) between 2 and 160),
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'fulfilled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.donations add column if not exists image_path text;
alter table public.charity_food add column if not exists image_path text;

create index if not exists donations_status_expiry_idx on public.donations(status, expiry_date);
create index if not exists donations_donor_created_idx on public.donations(donor_id, created_at desc);
create index if not exists donation_requests_donation_idx on public.donation_requests(donation_id, status);
create index if not exists donation_requests_charity_idx on public.donation_requests(charity_id, created_at desc);
create unique index if not exists donation_requests_one_accepted_idx on public.donation_requests(donation_id) where status = 'accepted';
create index if not exists charity_food_public_idx on public.charity_food(status, expiry_date, created_at desc);
create index if not exists charity_food_charity_idx on public.charity_food(charity_id, created_at desc);
create index if not exists recipient_requests_charity_idx on public.recipient_requests(charity_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.guard_donation_status()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if old.status = new.status then return new; end if;

  if not (
    (old.status = 'available' and new.status in ('coordinating', 'cancelled', 'expired'))
    or (old.status = 'coordinating' and new.status in ('received', 'cancelled', 'expired'))
  ) then
    raise exception 'Invalid donor offer status transition';
  end if;

  if new.status = 'coordinating' and not exists (
    select 1 from public.donation_requests r where r.donation_id = new.id and r.status = 'accepted'
  ) then
    raise exception 'A charity request must be accepted before coordination begins';
  end if;

  if new.status = 'received' and not exists (
    select 1 from public.charity_food f where f.source_donation_id = new.id
  ) then
    raise exception 'A charity receipt must be recorded before the donor offer is received';
  end if;
  return new;
end;
$$;

create or replace function public.guard_charity_food_status()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if old.status = new.status then return new; end if;
  if not (
    (old.status = 'available' and new.status in ('fulfilled', 'paused', 'expired'))
    or (old.status = 'paused' and new.status in ('available', 'expired'))
  ) then
    raise exception 'Invalid charity offer status transition';
  end if;
  return new;
end;
$$;

create or replace function public.charity_has_accepted_request(p_donation_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.donation_requests r
    where r.donation_id = p_donation_id and r.charity_id = auth.uid() and r.status = 'accepted'
  );
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
drop trigger if exists donations_set_updated_at on public.donations;
create trigger donations_set_updated_at before update on public.donations
for each row execute function public.set_updated_at();
drop trigger if exists donations_guard_status on public.donations;
create trigger donations_guard_status before update of status on public.donations
for each row execute function public.guard_donation_status();
drop trigger if exists donation_requests_set_updated_at on public.donation_requests;
create trigger donation_requests_set_updated_at before update on public.donation_requests
for each row execute function public.set_updated_at();
drop trigger if exists charity_food_set_updated_at on public.charity_food;
create trigger charity_food_set_updated_at before update on public.charity_food
for each row execute function public.set_updated_at();
drop trigger if exists charity_food_guard_status on public.charity_food;
create trigger charity_food_guard_status before update of status on public.charity_food
for each row execute function public.guard_charity_food_status();
drop trigger if exists recipient_requests_set_updated_at on public.recipient_requests;
create trigger recipient_requests_set_updated_at before update on public.recipient_requests
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text := new.raw_user_meta_data ->> 'role';
begin
  if requested_role not in ('donor', 'charity') then
    raise exception 'A valid donor or charity role is required';
  end if;

  insert into public.profiles (id, role, org_name, location)
  values (
    new.id,
    requested_role,
    nullif(trim(new.raw_user_meta_data ->> 'org_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'location'), '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.respond_to_donation_request(p_request_id uuid, p_response text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  request_row public.donation_requests%rowtype;
  donation_row public.donations%rowtype;
begin
  if auth.uid() is null or p_response not in ('accepted', 'declined') then
    raise exception 'Invalid request response';
  end if;

  select r.* into request_row
  from public.donation_requests r
  where r.id = p_request_id;
  if not found then raise exception 'Request not found'; end if;

  select d.* into donation_row
  from public.donations d
  where d.id = request_row.donation_id
  for update;

  if donation_row.donor_id <> auth.uid() or request_row.status <> 'pending' then
    raise exception 'This request can no longer be changed';
  end if;

  if p_response = 'accepted' then
    if donation_row.status <> 'available' then
      raise exception 'This offer is no longer available';
    end if;
    if exists (
      select 1 from public.donation_requests r
      where r.donation_id = request_row.donation_id and r.status = 'accepted' and r.id <> request_row.id
    ) then
      raise exception 'Another charity has already been accepted';
    end if;

    update public.donation_requests set status = p_response where id = request_row.id;
    update public.donation_requests
    set status = 'declined'
    where donation_id = request_row.donation_id and id <> request_row.id and status = 'pending';
    update public.donations set status = 'coordinating' where id = donation_row.id;
  else
    update public.donation_requests set status = p_response where id = request_row.id;
  end if;
end;
$$;

create or replace function public.confirm_donation_receipt(p_request_id uuid, p_quantity numeric)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  request_row public.donation_requests%rowtype;
  donation_row public.donations%rowtype;
  charity_profile public.profiles%rowtype;
  new_food_id uuid;
begin
  if auth.uid() is null or p_quantity <= 0 then
    raise exception 'A positive received quantity is required';
  end if;

  select r.* into request_row
  from public.donation_requests r
  where r.id = p_request_id and r.charity_id = auth.uid() and r.status = 'accepted';
  if not found then raise exception 'Accepted charity request not found'; end if;

  select d.* into donation_row
  from public.donations d
  where d.id = request_row.donation_id
  for update;
  if donation_row.status <> 'coordinating' or p_quantity > donation_row.quantity then
    raise exception 'The received quantity must be positive and no greater than the offer';
  end if;

  select p.* into charity_profile from public.profiles p where p.id = auth.uid() and p.role = 'charity';
  if not found then raise exception 'A charity profile is required'; end if;

  insert into public.charity_food (
    source_donation_id, charity_id, charity_name, title, description, category,
    quantity, unit, area, expiry_date, allergens, storage_notes, image_path, status
  ) values (
    donation_row.id, charity_profile.id, charity_profile.org_name, donation_row.title,
    donation_row.description, donation_row.category, p_quantity, donation_row.unit,
    charity_profile.location, donation_row.expiry_date, donation_row.allergens,
    donation_row.storage_notes, donation_row.image_path, 'available'
  ) returning id into new_food_id;

  update public.donations set status = 'received' where id = donation_row.id;
  return new_food_id;
end;
$$;

create or replace function public.update_recipient_request_status(p_request_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  request_row public.recipient_requests%rowtype;
begin
  if auth.uid() is null or p_status not in ('accepted', 'declined', 'fulfilled') then
    raise exception 'Invalid community request status';
  end if;

  select r.* into request_row from public.recipient_requests r
  where r.id = p_request_id and r.charity_id = auth.uid()
  for update;
  if not found then raise exception 'Community request not found'; end if;

  if not (
    (request_row.status = 'pending' and p_status in ('accepted', 'declined'))
    or (request_row.status = 'accepted' and p_status = 'fulfilled')
  ) then
    raise exception 'This community request cannot move to that status';
  end if;

  update public.recipient_requests set status = p_status where id = request_row.id;
end;
$$;

create or replace function public.update_charity_food_status(p_food_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  food_row public.charity_food%rowtype;
begin
  if auth.uid() is null or p_status not in ('available', 'fulfilled', 'paused', 'expired') then
    raise exception 'Invalid charity offer status';
  end if;

  select f.* into food_row from public.charity_food f
  where f.id = p_food_id and f.charity_id = auth.uid()
  for update;
  if not found then raise exception 'Charity offer not found'; end if;

  update public.charity_food set status = p_status where id = food_row.id;
end;
$$;

alter table public.profiles enable row level security;
alter table public.donations enable row level security;
alter table public.donation_requests enable row level security;
alter table public.charity_food enable row level security;
alter table public.recipient_requests enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
for select to authenticated using (id = auth.uid());

drop policy if exists donations_select_for_owner_or_charity on public.donations;
create policy donations_select_for_owner_or_charity on public.donations
for select to authenticated using (
  donor_id = auth.uid()
  or (
    status = 'available' and expiry_date >= current_date
    and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'charity')
  )
  or (status in ('coordinating', 'received') and public.charity_has_accepted_request(id))
);
drop policy if exists donors_insert_own_donations on public.donations;
create policy donors_insert_own_donations on public.donations
for insert to authenticated with check (
  donor_id = auth.uid()
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'donor')
);
drop policy if exists donors_update_own_donations on public.donations;
create policy donors_update_own_donations on public.donations
for update to authenticated using (
  donor_id = auth.uid() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'donor')
) with check (
  donor_id = auth.uid() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'donor')
);

drop policy if exists donation_requests_select_participants on public.donation_requests;
create policy donation_requests_select_participants on public.donation_requests
for select to authenticated using (
  charity_id = auth.uid()
  or exists (select 1 from public.donations d where d.id = donation_id and d.donor_id = auth.uid())
);
drop policy if exists charity_insert_own_donation_requests on public.donation_requests;
create policy charity_insert_own_donation_requests on public.donation_requests
for insert to authenticated with check (
  charity_id = auth.uid()
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'charity' and p.org_name = charity_name)
  and exists (select 1 from public.donations d where d.id = donation_id and d.status = 'available' and d.expiry_date >= current_date)
);
drop policy if exists charity_withdraw_pending_donation_requests on public.donation_requests;
create policy charity_withdraw_pending_donation_requests on public.donation_requests
for delete to authenticated using (charity_id = auth.uid() and status = 'pending');

drop policy if exists charity_food_public_available_or_owner on public.charity_food;
create policy charity_food_public_available_or_owner on public.charity_food
for select to anon, authenticated using (
  (status = 'available' and expiry_date >= current_date)
  or charity_id = auth.uid()
);
drop policy if exists charity_insert_own_food on public.charity_food;
drop policy if exists charity_update_own_food on public.charity_food;

drop policy if exists recipients_insert_pending_request on public.recipient_requests;
create policy recipients_insert_pending_request on public.recipient_requests
for insert to anon, authenticated with check (
  status = 'pending'
  and exists (
    select 1 from public.charity_food f
    where f.id = charity_food_id and f.charity_id = charity_id and f.status = 'available' and f.expiry_date >= current_date
  )
);
drop policy if exists charity_select_own_recipient_requests on public.recipient_requests;
create policy charity_select_own_recipient_requests on public.recipient_requests
for select to authenticated using (
  charity_id = auth.uid() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'charity')
);

grant execute on function public.respond_to_donation_request(uuid, text) to authenticated;
grant execute on function public.confirm_donation_receipt(uuid, numeric) to authenticated;
grant execute on function public.update_recipient_request_status(uuid, text) to authenticated;
grant execute on function public.update_charity_food_status(uuid, text) to authenticated;
grant execute on function public.charity_has_accepted_request(uuid) to authenticated;
revoke execute on function public.respond_to_donation_request(uuid, text) from public, anon;
revoke execute on function public.confirm_donation_receipt(uuid, numeric) from public, anon;
revoke execute on function public.update_recipient_request_status(uuid, text) from public, anon;
revoke execute on function public.update_charity_food_status(uuid, text) from public, anon;
revoke execute on function public.charity_has_accepted_request(uuid) from public, anon;

insert into storage.buckets (id, name, public)
values ('food-images', 'food-images', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists food_images_public_read on storage.objects;
create policy food_images_public_read on storage.objects
for select to anon, authenticated using (bucket_id = 'food-images');
drop policy if exists food_images_upload_own_folder on storage.objects;
create policy food_images_upload_own_folder on storage.objects
for insert to authenticated with check (
  bucket_id = 'food-images'
  and (storage.foldername(name))[1] = auth.uid()::text
  and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'donor')
);
drop policy if exists food_images_delete_own_folder on storage.objects;
create policy food_images_delete_own_folder on storage.objects
for delete to authenticated using (
  bucket_id = 'food-images' and (storage.foldername(name))[1] = auth.uid()::text
);
