-- =====================================================================
-- V1.1 — Liste d'achats dans chaque travail (et écran « Courses »)
-- À exécuter UNE fois dans Supabase : menu « SQL Editor » > « New query »,
-- coller tout ce fichier, « Run ». Ne rien effacer de ce qui existe.
-- =====================================================================

-- Une ligne = une chose à acheter pour un travail (« 2 sacs de plâtre »…).
create table if not exists public.achats (
  id          uuid primary key default gen_random_uuid(),
  travail_id  uuid not null references public.travaux on delete cascade,
  libelle     text not null,
  achete      boolean not null default false,
  ordre       integer not null default 0
);

create index if not exists achats_travail_id_idx on public.achats (travail_id);

-- Même sécurité que les autres tables : réservé aux personnes autorisées,
-- et modifications diffusées en temps réel.
alter table public.achats enable row level security;

drop policy if exists acces_foyer on public.achats;
create policy acces_foyer on public.achats for all to authenticated
  using (public.est_autorise()) with check (public.est_autorise());

revoke all on public.achats from anon;
grant select, insert, update, delete on public.achats to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'achats'
  ) then
    alter publication supabase_realtime add table public.achats;
  end if;
end $$;
