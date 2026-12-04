-- ════════════════════════════════════════════════════════════════════
-- Site Joseph Djogbénou : schéma, sécurité (RLS) et stockage des médias
-- ════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ── Administrateurs ────────────────────────────────────────────────
-- Seuls les comptes listés ici peuvent gérer le site. Aucun compte public.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create policy "admins: lecture par un admin" on public.admins
  for select to authenticated using (public.is_admin());

-- ── Utilitaire : updated_at ───────────────────────────────────────
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

-- ── Actualités ─────────────────────────────────────────────────────
create table public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category text not null default 'institution' check (category in ('institution','conference','rencontre','intervention')),
  published_at date not null default current_date,
  title_fr text not null,
  title_en text,
  excerpt_fr text not null default '',
  excerpt_en text,
  body_fr text not null default '',
  body_en text,
  image_url text,
  image_credit text,
  source_url text,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index news_published_idx on public.news (status, published_at desc);
create trigger news_touch before update on public.news for each row execute function public.touch_updated_at();

-- ── Publications ───────────────────────────────────────────────────
create table public.publications (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('ouvrage','article','discours')),
  title_fr text not null,
  title_en text,
  year text,
  publisher text,
  description_fr text,
  description_en text,
  cover_url text,
  link_url text,
  sort int not null default 100,
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger publications_touch before update on public.publications for each row execute function public.touch_updated_at();

-- ── Galerie (photos et vidéos) ─────────────────────────────────────
create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  album_fr text not null,
  album_en text,
  caption_fr text not null,
  caption_en text,
  taken_on date,
  media_type text not null default 'image' check (media_type in ('image','video')),
  media_url text,
  video_url text,
  credit text,
  width int,
  height int,
  sort int not null default 100,
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger gallery_touch before update on public.gallery_items for each row execute function public.touch_updated_at();

-- ── Chronologie du parcours ────────────────────────────────────────
create table public.timeline_events (
  id uuid primary key default gen_random_uuid(),
  dimension text not null check (dimension in ('academique','juridique','institutionnel')),
  period text not null,
  title_fr text not null,
  title_en text,
  description_fr text,
  description_en text,
  source_url text,
  sort int not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger timeline_touch before update on public.timeline_events for each row execute function public.touch_updated_at();

-- ── Textes biographiques et éditoriaux (bilingues) ─────────────────
create table public.site_texts (
  key text primary key,
  body_fr text not null default '',
  body_en text,
  updated_at timestamptz not null default now()
);
create trigger texts_touch before update on public.site_texts for each row execute function public.touch_updated_at();

-- ── Messages du formulaire de contact ──────────────────────────────
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(subject) between 2 and 160),
  body text not null check (char_length(body) between 10 and 5000),
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index messages_created_idx on public.messages (created_at desc);

-- Limite anti-abus côté base : 5 messages par adresse et par heure.
create or replace function public.messages_rate_limit()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.messages
      where lower(email) = lower(new.email) and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'rate_limited';
  end if;
  return new;
end;
$$;
create trigger messages_rate before insert on public.messages for each row execute function public.messages_rate_limit();

-- ════════════════════════════════════════════════════════════════════
-- Row Level Security
-- ════════════════════════════════════════════════════════════════════
alter table public.news enable row level security;
alter table public.publications enable row level security;
alter table public.gallery_items enable row level security;
alter table public.timeline_events enable row level security;
alter table public.site_texts enable row level security;
alter table public.messages enable row level security;

-- Lecture publique des seuls contenus publiés
create policy "news: lecture publique" on public.news for select to anon, authenticated using (status = 'published' or public.is_admin());
create policy "publications: lecture publique" on public.publications for select to anon, authenticated using (status = 'published' or public.is_admin());
create policy "galerie: lecture publique" on public.gallery_items for select to anon, authenticated using (status = 'published' or public.is_admin());
create policy "chronologie: lecture publique" on public.timeline_events for select to anon, authenticated using (true);
create policy "textes: lecture publique" on public.site_texts for select to anon, authenticated using (true);

-- Écriture réservée aux administrateurs
create policy "news: gestion admin" on public.news for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "publications: gestion admin" on public.publications for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "galerie: gestion admin" on public.gallery_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "chronologie: gestion admin" on public.timeline_events for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "textes: gestion admin" on public.site_texts for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Messages : dépôt anonyme, lecture et gestion par les administrateurs uniquement
create policy "messages: dépôt public" on public.messages for insert to anon, authenticated with check (read = false);
create policy "messages: lecture admin" on public.messages for select to authenticated using (public.is_admin());
create policy "messages: mise à jour admin" on public.messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "messages: suppression admin" on public.messages for delete to authenticated using (public.is_admin());

-- ════════════════════════════════════════════════════════════════════
-- Stockage des médias (bucket public en lecture, écriture admin)
-- ════════════════════════════════════════════════════════════════════
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 12582912, array['image/jpeg','image/png','image/webp','image/avif','video/mp4','application/pdf'])
on conflict (id) do nothing;

create policy "media: écriture admin" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media: mise à jour admin" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media: suppression admin" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
