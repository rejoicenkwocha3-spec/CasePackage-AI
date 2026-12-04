-- CasePackage AI schema. Run once in Supabase Dashboard > SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, firm_name text, created_at timestamptz default now()
);
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','firm')),
  status text not null default 'inactive', updated_at timestamptz default now()
);
create table if not exists public.cases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  client_name text not null, incident_date date, incident_type text, injuries text, facts text,
  insurer text, policy_limit numeric(14,2), status text not null default 'intake', created_at timestamptz default now()
);
create table if not exists public.medical_events (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  provider text not null, category text not null default 'Physical Therapy', event_date date not null,
  description text, billed_amount numeric(12,2) not null default 0, created_at timestamptz default now()
);
create table if not exists public.case_documents (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  file_name text not null, storage_path text not null, size_bytes bigint, created_at timestamptz default now()
);
create table if not exists public.demand_letters (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.cases(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  content text not null, medical_specials numeric(14,2), created_at timestamptz default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(), name text, email text, message text, created_at timestamptz default now()
);

-- Row Level Security
do $$ declare t text; begin
  foreach t in array array['profiles','subscriptions','cases','medical_events','case_documents','demand_letters','contact_messages'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop; end $$;

create policy "own profile" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "read own subscription" on public.subscriptions for select using (user_id = auth.uid());
create policy "own cases" on public.cases for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own events" on public.medical_events for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own documents" on public.case_documents for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own letters" on public.demand_letters for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "anyone can send contact" on public.contact_messages for insert with check (true);
-- NOTE: subscriptions has no insert/update policy for users on purpose; plans are activated by an admin (service role) after verified payment.

-- Create profile + free subscription on signup
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  begin
    insert into public.profiles (id, full_name, firm_name) values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'firm_name') on conflict do nothing;
    insert into public.subscriptions (user_id) values (new.id) on conflict do nothing;
  exception when others then
    raise warning 'handle_new_user failed for %: %', new.id, sqlerrm;  -- never block signup
  end;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Private storage bucket for case files (path: <user_id>/<case_id>/<file>)
insert into storage.buckets (id, name, public) values ('case-files','case-files', false) on conflict do nothing;
create policy "own files read" on storage.objects for select using (bucket_id='case-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files write" on storage.objects for insert with check (bucket_id='case-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files delete" on storage.objects for delete using (bucket_id='case-files' and (storage.foldername(name))[1] = auth.uid()::text);
