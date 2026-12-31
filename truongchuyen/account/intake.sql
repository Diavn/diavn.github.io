-- STAGING ONLY. Dr. Dang Minh Tuan. V1.2.3. No real learner data.
begin;
create schema if not exists vt_intake;
revoke all on schema vt_intake from public, anon, authenticated;
create table if not exists vt_intake.profiles (
 uid uuid primary key references auth.users(id) on delete cascade,
 kind text not null check(kind in ('guardian','adult_learner','teacher')),
 full_name text not null,
 institution text not null,
 grade text,
 phone text not null,
 phone_confirmed_at timestamptz,
 programs text[] not null,
 needs text[] not null,
 strengths text,
 challenges text,
 goals text,
 consent_version text not null check(consent_version='staging-v123'),
 submitted_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists vt_intake.phone_audit (
 id bigint generated always as identity primary key,
 subject uuid not null references auth.users(id) on delete cascade,
 actor uuid not null references auth.users(id) on delete cascade,
 confirmed boolean not null,
 at timestamptz not null default now()
);
alter table vt_intake.profiles enable row level security;
alter table vt_intake.phone_audit enable row level security;
revoke all on all tables in schema vt_intake from public,anon,authenticated;

-- Verified identity from auth.users, never from form payload or JWT metadata.
create or replace function public.vt_intake_submit(p_form jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_uid uuid := auth.uid(); v_kind text; v_name text; v_school text; v_grade text;
 v_phone text; v_programs text[]; v_needs text[]; v_strengths text; v_challenges text; v_goals text;
begin
 if v_uid is null or not exists(select 1 from auth.users u where u.id=v_uid and u.email_confirmed_at is not null and u.email is not null and (u.banned_until is null or u.banned_until < now())) then
  raise exception 'Verified email required' using errcode='42501';
 end if;
 if p_form is null or jsonb_typeof(p_form)<>'object' or octet_length(p_form::text)>16000 then raise exception 'Invalid form' using errcode='22023'; end if;
 if exists(select 1 from jsonb_object_keys(p_form) k where k not in ('kind','full_name','institution','grade','phone','programs','needs','strengths','challenges','goals','consent','synthetic')) then raise exception 'Unexpected field' using errcode='22023'; end if;
 if p_form->'consent' is distinct from 'true'::jsonb or p_form->'synthetic' is distinct from 'true'::jsonb then raise exception 'Staging consent required' using errcode='22023'; end if;
 v_kind:=p_form->>'kind'; v_name:=btrim(coalesce(p_form->>'full_name','')); v_school:=btrim(coalesce(p_form->>'institution',''));
 v_grade:=nullif(btrim(coalesce(p_form->>'grade','')),''); v_phone:=regexp_replace(coalesce(p_form->>'phone',''),'[[:space:]().-]','','g');
 if v_kind is null or v_kind not in ('guardian','adult_learner','teacher') or length(v_name) not between 2 and 120 or length(v_school) not between 2 and 160 or v_phone !~ '^[+]?[0-9]{8,15}$' then raise exception 'Invalid required details' using errcode='22023'; end if;
 if v_kind <> 'teacher' and (v_grade is null or length(v_grade)>40) then raise exception 'Grade required' using errcode='22023'; end if;
 if v_kind='teacher' then v_grade:=null; end if;
 if jsonb_typeof(p_form->'programs') is distinct from 'array' or jsonb_typeof(p_form->'needs') is distinct from 'array' then raise exception 'Invalid selections' using errcode='22023'; end if;
 select array_agg(distinct value) into v_programs from jsonb_array_elements_text(p_form->'programs');
 select array_agg(distinct value) into v_needs from jsonb_array_elements_text(p_form->'needs');
 if v_programs is null or not(v_programs <@ array['AMC8','AMC10','AMC12','OlympiadMath','OlympiadPhysics','Singapore','IB','Cambridge','US','TeacherPD','Other']) or v_needs is null or not(v_needs <@ array['course','coaching','study_abroad','roadmap','teacher_training']) then raise exception 'Invalid selections' using errcode='22023'; end if;
 if v_kind='teacher' and not ('teacher_training'=any(v_needs)) then raise exception 'Teacher training required' using errcode='22023'; end if;
 if v_kind<>'teacher' and 'teacher_training'=any(v_needs) then raise exception 'Choose learner service' using errcode='22023'; end if;
 v_strengths:=nullif(btrim(coalesce(p_form->>'strengths','')),''); v_challenges:=nullif(btrim(coalesce(p_form->>'challenges','')),''); v_goals:=nullif(btrim(coalesce(p_form->>'goals','')),'');
 if coalesce(length(v_strengths),0)>1000 or coalesce(length(v_challenges),0)>1000 or coalesce(length(v_goals),0)>1500 then raise exception 'Text too long' using errcode='22023'; end if;
 if exists(select 1 from vt_library.accounts where uid=v_uid and status='suspended') then raise exception 'Account suspended' using errcode='42501'; end if;
 if not exists(select 1 from vt_library.accounts where uid=v_uid) then perform public.vt_library_register(); end if;
 if not exists(select 1 from vt_library.accounts where uid=v_uid and role in ('reader','student') and status in ('pending','active')) then raise exception 'Registration not allowed' using errcode='42501'; end if;
 insert into vt_intake.profiles(uid,kind,full_name,institution,grade,phone,programs,needs,strengths,challenges,goals,consent_version)
 values(v_uid,v_kind,v_name,v_school,v_grade,v_phone,v_programs,v_needs,v_strengths,v_challenges,v_goals,'staging-v123')
 on conflict(uid) do update set kind=excluded.kind,full_name=excluded.full_name,institution=excluded.institution,grade=excluded.grade,
 phone_confirmed_at=case when profiles.phone=excluded.phone then profiles.phone_confirmed_at else null end,
 phone=excluded.phone,programs=excluded.programs,needs=excluded.needs,strengths=excluded.strengths,challenges=excluded.challenges,goals=excluded.goals,updated_at=now();
 return jsonb_build_object('saved',true);
end $$;
create or replace function public.vt_intake_me()
returns jsonb language sql stable security definer set search_path='' as $$
 select to_jsonb(p)-'uid' from vt_intake.profiles p join auth.users u on u.id=p.uid where p.uid=auth.uid() and u.email_confirmed_at is not null and (u.banned_until is null or u.banned_until<now())
$$;
create or replace function public.vt_intake_admin_page(p_offset int default 0)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not coalesce(vt_library.is_admin(auth.uid()),false) then raise exception 'Admin MFA required' using errcode='42501'; end if;
 return coalesce((select jsonb_agg(to_jsonb(x) order by x.updated_at desc,x.uid) from
 (select p.*,u.email,a.status,a.role from vt_intake.profiles p join auth.users u on u.id=p.uid join vt_library.accounts a on a.uid=p.uid order by p.updated_at desc,p.uid limit 50 offset greatest(0,least(coalesce(p_offset,0),100000))) x),'[]'::jsonb);
end $$;
create or replace function public.vt_intake_admin_phone(p_uid uuid,p_confirmed boolean)
returns void language plpgsql security definer set search_path='' as $$
begin
 if not coalesce(vt_library.is_admin(auth.uid()),false) then raise exception 'Admin MFA required' using errcode='42501'; end if;
 if p_confirmed is null then raise exception 'Invalid confirmation' using errcode='22023'; end if;
 update vt_intake.profiles set phone_confirmed_at=case when p_confirmed then now() else null end where uid=p_uid;
 if not found then raise exception 'No registration' using errcode='22023'; end if;
 insert into vt_intake.phone_audit(subject,actor,confirmed) values(p_uid,auth.uid(),p_confirmed);
end $$;
revoke all on function public.vt_intake_submit(jsonb),public.vt_intake_me(),public.vt_intake_admin_page(int),public.vt_intake_admin_phone(uuid,boolean) from public,anon,authenticated;
grant execute on function public.vt_intake_submit(jsonb),public.vt_intake_me(),public.vt_intake_admin_page(int),public.vt_intake_admin_phone(uuid,boolean) to authenticated;
commit;
