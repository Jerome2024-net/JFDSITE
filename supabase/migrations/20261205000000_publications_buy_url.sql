-- Lien vers un point de vente vérifié (libraire ou éditeur) pour chaque ouvrage.
alter table public.publications add column if not exists buy_url text;
