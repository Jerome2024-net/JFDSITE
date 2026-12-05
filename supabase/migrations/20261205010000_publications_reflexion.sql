-- Nouvelle rubrique « Réflexions » (tribunes, entretiens, essais) dans l'espace Contributions.
alter table public.publications drop constraint if exists publications_kind_check;
alter table public.publications add constraint publications_kind_check check (kind in ('ouvrage','article','discours','reflexion'));
