-- 배움탐험 전용 신규 프로젝트에서만 설치. 해양패권 프로젝트 금지.
-- No client-accessible writes except owner-scoped RPC; every block is immutable.
begin;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.kids_family_heads (
 owner_id uuid primary key references auth.users(id) on delete cascade,
 revision bigint not null check (revision >= 1),
 manifest jsonb not null,
 previous_manifest jsonb,
 updated_at timestamptz not null default now()
);
create table if not exists public.kids_family_blocks (
 owner_id uuid not null references auth.users(id) on delete cascade,
 segment_key text not null check (length(segment_key) between 1 and 400),
 sha text not null check (sha ~ '^[a-f0-9]{64}$'),
 raw text not null check (octet_length(raw) <= 2000000),
 created_at timestamptz not null default now(),
 primary key(owner_id,segment_key,sha)
);
alter table public.kids_family_heads enable row level security;
alter table public.kids_family_blocks enable row level security;
revoke all on public.kids_family_heads,public.kids_family_blocks from public,anon,authenticated;
grant select on public.kids_family_heads,public.kids_family_blocks to authenticated;
drop policy if exists kids_read_own_head on public.kids_family_heads;
create policy kids_read_own_head on public.kids_family_heads for select to authenticated using ((select auth.uid())=owner_id);
drop policy if exists kids_read_own_block on public.kids_family_blocks;
create policy kids_read_own_block on public.kids_family_blocks for select to authenticated using ((select auth.uid())=owner_id);

create or replace function public.kids_stage_blocks(p_blocks jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare u uuid:=auth.uid(); b jsonb; n integer; k text; h text; v text;
begin
 if u is null then raise exception 'AUTH_REQUIRED'; end if;
 if jsonb_typeof(p_blocks) is distinct from 'array' or jsonb_array_length(p_blocks) not between 1 and 32 or octet_length(p_blocks::text)>2000000 then raise exception 'INVALID_BATCH'; end if;
 -- Serialize writes only for this family; another user is independent.
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(u::text,0));
 n:=0;
 for b in select value from jsonb_array_elements(p_blocks) loop
  k:=b->>'key'; h:=b->>'sha'; v:=b->>'raw';
  if k is null or length(k) not between 1 and 400 or h is null or h !~ '^[a-f0-9]{64}$' or v is null or octet_length(v)>2000000 then raise exception 'INVALID_BLOCK'; end if;
  if encode(extensions.digest(convert_to(v,'UTF8'),'sha256'),'hex')<>h then raise exception 'BLOCK_HASH_MISMATCH'; end if;
  perform v::jsonb; -- each segment must be valid JSON
  insert into public.kids_family_blocks(owner_id,segment_key,sha,raw) values(u,k,h,v)
   on conflict(owner_id,segment_key,sha) do nothing;
  if not exists(select 1 from public.kids_family_blocks where owner_id=u and segment_key=k and sha=h and raw=v) then raise exception 'BLOCK_CONFLICT'; end if;
  n:=n+1;
 end loop;
 return n;
end $$;

create or replace function public.kids_commit_family(p_expected_revision bigint,p_manifest jsonb)
returns bigint language plpgsql security definer set search_path = '' as $$
declare u uuid:=auth.uid(); current_revision bigint; prior jsonb; n integer; unique_n integer;
begin
 if u is null then raise exception 'AUTH_REQUIRED'; end if;
 if p_expected_revision is null or p_expected_revision<0 or jsonb_typeof(p_manifest) is distinct from 'array' or jsonb_array_length(p_manifest) not between 2 and 20000 or octet_length(p_manifest::text)>4000000 then raise exception 'INVALID_MANIFEST'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(u::text,0));
 select revision,manifest into current_revision,prior from public.kids_family_heads where owner_id=u;
 current_revision:=coalesce(current_revision,0);
 if current_revision<>p_expected_revision then raise exception 'REVISION_CONFLICT' using errcode='40001'; end if;
 select count(*),count(distinct e->>'key') into n,unique_n from jsonb_array_elements(p_manifest) e;
 if n<>unique_n then raise exception 'DUPLICATE_SEGMENT'; end if;
 if exists(select 1 from jsonb_array_elements(p_manifest) e where
   e->>'key' is null or length(e->>'key') not between 1 and 400 or e->>'sha' is null or e->>'sha' !~ '^[a-f0-9]{64}$'
   or not exists(select 1 from public.kids_family_blocks b where b.owner_id=u and b.segment_key=e->>'key' and b.sha=e->>'sha')) then raise exception 'MISSING_BLOCK'; end if;
 if not exists(select 1 from jsonb_array_elements(p_manifest) e where e->>'key'='primary/meta')
 or not exists(select 1 from jsonb_array_elements(p_manifest) e where e->>'key'='secondary/meta') then raise exception 'MISSING_PROFILE'; end if;
 if prior=p_manifest then return current_revision; end if;
 insert into public.kids_family_heads(owner_id,revision,manifest,previous_manifest,updated_at)
 values(u,current_revision+1,p_manifest,prior,now())
 on conflict(owner_id) do update set revision=excluded.revision,manifest=excluded.manifest,previous_manifest=excluded.previous_manifest,updated_at=excluded.updated_at;
 -- Only old, unreachable staged copies; never latest/previous family records.
 delete from public.kids_family_blocks b where b.owner_id=u and b.created_at<now()-interval '24 hours'
 and not exists(select 1 from jsonb_array_elements(p_manifest) e where e->>'key'=b.segment_key and e->>'sha'=b.sha)
 and not exists(select 1 from jsonb_array_elements(coalesce(prior,'[]'::jsonb)) e where e->>'key'=b.segment_key and e->>'sha'=b.sha);
 return current_revision+1;
end $$;
revoke execute on function public.kids_stage_blocks(jsonb),public.kids_commit_family(bigint,jsonb) from public,anon;
grant execute on function public.kids_stage_blocks(jsonb),public.kids_commit_family(bigint,jsonb) to authenticated;
commit;
