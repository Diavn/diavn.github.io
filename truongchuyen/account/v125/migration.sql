-- V1.2.5 STAGING ONLY. Verified adult test identities; synthetic profiles. Dr. Dang Minh Tuan.
begin;
create schema if not exists vt124;
revoke all on schema vt124 from public,anon,authenticated;
-- Fail closed: no invited identities or roles created by this migration.
create table vt124.testers(uid uuid primary key references auth.users(id) on delete cascade,
 role text not null check(role in ('reader','admin')), status text not null check(status in ('pending','active','suspended')),
 enabled boolean not null default true, created_at timestamptz not null default now());
create table vt124.households (
 uid uuid primary key references auth.users(id) on delete cascade,
 kind text not null check(kind in ('guardian','adult_learner','teacher')),
 contact_name text not null check(length(contact_name) between 2 and 120),
 phone text not null check(phone ~ '^[+]?[0-9]{8,15}$'),
 phone_confirmed_at timestamptz,
 consent_version text not null check(consent_version='qa-v124'),
 created_at timestamptz not null default now()
);
create table vt124.subjects (
 id uuid primary key default gen_random_uuid(), owner_uid uuid not null references vt124.households(uid) on delete cascade,
 kind text not null check(kind in ('child','adult_learner','teacher')),
 full_name text not null check(length(full_name) between 2 and 120),
 institution text not null check(length(institution) between 2 and 160),
 grade text check(length(grade)<=40),
 strengths text check(length(strengths)<=1000), challenges text check(length(challenges)<=1000), goals text check(length(goals)<=1500),
 needs text[] not null check(cardinality(needs)>0 and needs <@ array['course','coaching','study_abroad','roadmap','teacher_training']),
 active boolean not null default true, created_at timestamptz not null default now(),
 unique(id,owner_uid), check(kind='teacher' or (grade is not null and length(grade)>0))
);
create table vt124.programs (
 code text primary key check(code ~ '^[A-Za-z0-9_-]{2,40}$'),
 title text not null, audience text not null check(audience in ('learner','teacher','all')),
 reading text not null default 'public' check(reading in ('public','registered','request','paid','closed')),
 learning text not null default 'request' check(learning in ('registered','request','paid','closed')),
 pdf text not null default 'request' check(pdf in ('registered','request','paid','closed')),
 active boolean not null default true
);
insert into vt124.programs(code,title,audience) values
 ('AMC8','AMC 8','learner'),('AMC10','AMC 10','learner'),('AMC12','AMC 12','learner'),('OlympiadMath','Chuyên Toán','learner'),('OlympiadPhysics','Chuyên Lý','learner'),('Singapore','Singapore','learner'),('IB','IB','learner'),('Cambridge','Cambridge','learner'),('US','America / International','learner'),('TeacherPD','Teacher development','teacher');
create table vt124.mods(uid uuid references auth.users(id) on delete cascade,program text references vt124.programs(code),primary key(uid,program));
create table vt124.requests(
 id uuid primary key default gen_random_uuid(), subject uuid not null references vt124.subjects(id), program text not null references vt124.programs(code),
 capability text not null check(capability in ('read','learn','pdf')), state text not null default 'pending' check(state in ('pending','approved','declined','withdrawn','revoked')),
 created_at timestamptz not null default now(), decided_at timestamptz, decided_by uuid references auth.users(id)
);
create unique index one_open_request on vt124.requests(subject,program,capability) where state='pending';
-- Payment state is a manual attestation, NOT a bank integration. No amounts, bank accounts or payment evidence files.
create table vt124.payments(
 id uuid primary key default gen_random_uuid(), subject uuid not null references vt124.subjects(id),program text not null references vt124.programs(code), verified boolean not null default false, verified_at timestamptz, verified_by uuid references auth.users(id),
 unique(subject,program)
);
create table vt124.grants(
 subject uuid references vt124.subjects(id),program text references vt124.programs(code),capability text check(capability in ('read','learn','pdf')),
 granted_by uuid not null references auth.users(id), starts_at timestamptz not null default now(), expires_at timestamptz not null, revoked_at timestamptz,
 primary key(subject,program,capability),check(expires_at>starts_at)
);
create table vt124.blocks(subject uuid references vt124.subjects(id),program text references vt124.programs(code),capability text check(capability in ('read','learn','pdf')),blocked_by uuid not null references auth.users(id),blocked_at timestamptz not null default now(),primary key(subject,program,capability));
create table vt124.audit(id bigint generated always as identity primary key,actor uuid not null,action text not null,subject uuid,program text,capability text,at timestamptz not null default now());
create table vt124.pdf_resources(resource_id text primary key, program text not null references vt124.programs(code), object_path text unique not null, published boolean not null default false);
do $$ declare t text; begin foreach t in array array['testers','households','subjects','programs','mods','requests','payments','grants','blocks','audit','pdf_resources'] loop execute format('alter table vt124.%I enable row level security',t); end loop; end $$;
revoke all on all tables in schema vt124 from public,anon,authenticated;
revoke all on all sequences in schema vt124 from public,anon,authenticated;
create function vt124.verified(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
 select p_uid is not null and exists(select 1 from auth.users u where u.id=p_uid and u.email is not null and u.email_confirmed_at is not null and (u.banned_until is null or u.banned_until<now())) and exists(select 1 from vt124.testers t where t.uid=p_uid and t.enabled and t.status<>'suspended')
$$;
create function vt124.active_account(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
 select vt124.verified(p_uid) and exists(select 1 from vt124.testers a where a.uid=p_uid and a.status='active')
$$;
create function vt124.is_admin(p_uid uuid) returns boolean language sql stable security definer set search_path='' as $$
 select p_uid=auth.uid() and coalesce(auth.jwt()->>'aal','')='aal2' and vt124.active_account(p_uid) and exists(select 1 from vt124.testers t where t.uid=p_uid and t.role='admin')
$$;
create function vt124.staff(p_program text) returns boolean language sql stable security definer set search_path='' as $$
 select vt124.active_account(auth.uid()) and ((coalesce(vt124.is_admin(auth.uid()),false)) or (coalesce(auth.jwt()->>'aal','')='aal2' and exists(select 1 from vt124.mods m where m.uid=auth.uid() and m.program=p_program)))
$$;
create function vt124.owns(p_subject uuid) returns boolean language sql stable security definer set search_path='' as $$
 select vt124.verified(auth.uid()) and exists(select 1 from vt124.subjects s where s.id=p_subject and s.owner_uid=auth.uid() and s.active)
$$;
create function vt124.policy(p_program text,p_cap text) returns text language sql stable security definer set search_path='' as $$
 select case p_cap when 'read' then reading when 'learn' then learning when 'pdf' then pdf else 'closed' end from vt124.programs where code=p_program and active
$$;
create function vt124.compatible(p_subject uuid,p_program text) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from vt124.subjects s join vt124.programs p on p.code=p_program where s.id=p_subject and s.active and p.active and (p.audience='all' or (p.audience='teacher' and s.kind='teacher') or (p.audience='learner' and s.kind<>'teacher')))
$$;
create function vt124.allowed(p_uid uuid,p_subject uuid,p_program text,p_cap text) returns boolean language sql stable security definer set search_path='' as $$
 select coalesce(vt124.active_account(p_uid) and exists(select 1 from vt124.subjects s where s.id=p_subject and s.owner_uid=p_uid and s.active) and vt124.compatible(p_subject,p_program) and not exists(select 1 from vt124.blocks b where b.subject=p_subject and b.program=p_program and b.capability=p_cap) and
 (vt124.policy(p_program,p_cap) in ('public','registered') or (vt124.policy(p_program,p_cap) in ('request','paid') and exists(select 1 from vt124.grants g where g.subject=p_subject and g.program=p_program and g.capability=p_cap and g.revoked_at is null and g.starts_at<=now() and g.expires_at>now()) and
 (vt124.policy(p_program,p_cap)<>'paid' or exists(select 1 from vt124.payments pay where pay.subject=p_subject and pay.program=p_program and pay.verified)))),false)
$$;
create function public.vt124_register(p_kind text,p_name text,p_phone text,p_consent boolean,p_synthetic boolean) returns void language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); n text:=btrim(coalesce(p_name,'')); ph text:=regexp_replace(coalesce(p_phone,''),'[[:space:]().-]','','g');
begin
 if not vt124.verified(u) or p_consent is distinct from true or p_synthetic is distinct from true or p_kind is null or p_kind not in ('guardian','adult_learner','teacher') or n !~ '^QA Contact [A-Z0-9]{1,8}$' or ph <> '0900000000' then raise exception 'Invalid verified QA registration' using errcode='22023';end if;
 if not exists(select 1 from vt124.testers where uid=u and role='reader' and status in ('pending','active')) then raise exception 'Registration denied' using errcode='42501';end if;
 insert into vt124.households(uid,kind,contact_name,phone,consent_version) values(u,p_kind,n,ph,'qa-v124') on conflict(uid) do update set contact_name=excluded.contact_name,phone_confirmed_at=case when households.phone=excluded.phone then households.phone_confirmed_at else null end,phone=excluded.phone where households.kind=excluded.kind;
 if not found then raise exception 'Account type cannot be changed here' using errcode='22023';end if;
end $$;
create function public.vt124_add_subject(p_name text,p_institution text,p_grade text,p_strengths text,p_challenges text,p_goals text,p_needs text[],p_synthetic boolean) returns uuid language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); k text; sid uuid;
begin
 if not vt124.verified(u) or p_synthetic is distinct from true or not exists(select 1 from vt124.testers where uid=u and status in ('pending','active') and role='reader') then raise exception 'Denied' using errcode='42501';end if;
 select kind into k from vt124.households where uid=u for update;
 if k is null then raise exception 'Register first';end if;
 if (select count(*) from vt124.subjects where owner_uid=u)>=(case when k='guardian' then 8 else 1 end) then raise exception 'QA profile limit';end if;
 if p_name is null or p_name !~ '^QA (Child|Learner|Teacher) [A-Z0-9]{1,12}$' or p_institution is distinct from 'QA School' or coalesce(p_strengths,'')<>'' or coalesce(p_challenges,'')<>'' or coalesce(p_goals,'')<>'' or (k<>'teacher' and coalesce(p_grade,'') not in ('1','2','3','4','5','6','7','8','9','10','11','12')) then raise exception 'Synthetic QA fields required';end if;
 if p_needs is null or array_position(p_needs,null) is not null or (k='teacher' and p_needs is distinct from array['teacher_training']) or (k<>'teacher' and 'teacher_training'=any(p_needs)) then raise exception 'Invalid needs';end if;
 insert into vt124.subjects(owner_uid,kind,full_name,institution,grade,strengths,challenges,goals,needs) values(u,case when k='guardian' then 'child' else k end,btrim(p_name),btrim(p_institution),case when k='teacher' then null else nullif(btrim(p_grade),'') end,p_strengths,p_challenges,p_goals,p_needs) returning id into sid;
 return sid;
end $$;
create function public.vt124_me() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('household',(select to_jsonb(h)-'uid' from vt124.households h where h.uid=auth.uid()),'subjects',coalesce((select jsonb_agg(to_jsonb(s)-'owner_uid' order by s.created_at) from vt124.subjects s where s.owner_uid=auth.uid() and s.active),'[]'::jsonb),'requests',coalesce((select jsonb_agg(to_jsonb(r)-'decided_by' order by r.created_at desc) from vt124.requests r join vt124.subjects s on s.id=r.subject where s.owner_uid=auth.uid()),'[]'::jsonb)) where vt124.verified(auth.uid())
$$;
create function public.vt124_catalog() returns jsonb language sql stable security definer set search_path='' as $$select coalesce(jsonb_agg(to_jsonb(p) order by p.code),'[]'::jsonb) from vt124.programs p where p.active$$;
create function public.vt124_request(p_subject uuid,p_program text,p_cap text) returns uuid language plpgsql security definer set search_path='' as $$
declare rid uuid;
begin
 if not vt124.owns(p_subject) or not vt124.active_account(auth.uid()) or not vt124.compatible(p_subject,p_program) or coalesce(vt124.policy(p_program,p_cap),'closed') not in ('request','paid') then raise exception 'Request denied' using errcode='42501';end if;
 if vt124.allowed(auth.uid(),p_subject,p_program,p_cap) then raise exception 'Already authorized';end if;
 if (select count(*) from vt124.requests where subject=p_subject and state='pending')>=30 then raise exception 'Too many open requests';end if;
 insert into vt124.requests(subject,program,capability) values(p_subject,p_program,p_cap) returning id into rid;
 return rid;
end $$;
create function public.vt124_access(p_subject uuid,p_program text,p_cap text) returns boolean language sql stable security definer set search_path='' as $$select vt124.allowed(auth.uid(),p_subject,p_program,p_cap)$$;
create function public.vt124_catalog_set(p_program text,p_read text,p_learn text,p_pdf text,p_active boolean) returns void language plpgsql security definer set search_path='' as $$
begin
 if not coalesce(vt124.is_admin(auth.uid()),false) or not vt124.active_account(auth.uid()) then raise exception 'Admin MFA required' using errcode='42501';end if;
 update vt124.programs set reading=p_read,learning=p_learn,pdf=p_pdf,active=p_active where code=p_program;
 if not found then raise exception 'No program';end if;
 insert into vt124.audit(actor,action,program) values(auth.uid(),'catalog_set',p_program);
end $$;
create function public.vt124_payment_set(p_subject uuid,p_program text,p_verified boolean) returns void language plpgsql security definer set search_path='' as $$
begin
 if not coalesce(vt124.is_admin(auth.uid()),false) or not vt124.active_account(auth.uid()) or p_verified is null or not vt124.compatible(p_subject,p_program) then raise exception 'Admin MFA required' using errcode='42501';end if;
 insert into vt124.payments(subject,program,verified,verified_at,verified_by) values(p_subject,p_program,p_verified,now(),auth.uid()) on conflict(subject,program) do update set verified=excluded.verified,verified_at=excluded.verified_at,verified_by=excluded.verified_by;
 if not p_verified then update vt124.grants set revoked_at=now() where subject=p_subject and program=p_program and vt124.policy(p_program,capability)='paid' and revoked_at is null;end if;
 insert into vt124.audit(actor,action,subject,program) values(auth.uid(),case when p_verified then 'payment_verified' else 'payment_reversed' end,p_subject,p_program);
end $$;
create function public.vt124_grant(p_subject uuid,p_program text,p_cap text,p_expiry timestamptz) returns void language plpgsql security definer set search_path='' as $$
begin
 if not vt124.staff(p_program) or not vt124.compatible(p_subject,p_program) or exists(select 1 from vt124.subjects where id=p_subject and owner_uid=auth.uid()) or not exists(select 1 from vt124.subjects where id=p_subject and vt124.active_account(owner_uid)) or coalesce(vt124.policy(p_program,p_cap),'closed') not in ('registered','request','paid') then raise exception 'Grant denied' using errcode='42501';end if;
 if p_expiry is null or p_expiry<=now() or p_expiry>now()+interval '366 days' then raise exception 'Invalid expiry';end if;
 if vt124.policy(p_program,p_cap)='paid' and not exists(select 1 from vt124.payments where subject=p_subject and program=p_program and verified) then raise exception 'Payment not verified' using errcode='42501';end if;
 insert into vt124.grants(subject,program,capability,granted_by,expires_at) values(p_subject,p_program,p_cap,auth.uid(),p_expiry) on conflict(subject,program,capability) do update set granted_by=excluded.granted_by,starts_at=now(),expires_at=excluded.expires_at,revoked_at=null;
 delete from vt124.blocks where subject=p_subject and program=p_program and capability=p_cap;
 update vt124.requests set state='approved',decided_at=now(),decided_by=auth.uid() where subject=p_subject and program=p_program and capability=p_cap and state='pending';
 insert into vt124.audit(actor,action,subject,program,capability) values(auth.uid(),'grant',p_subject,p_program,p_cap);
end $$;
create function public.vt124_revoke(p_subject uuid,p_program text,p_cap text) returns void language plpgsql security definer set search_path='' as $$
begin
 if not vt124.staff(p_program) or not vt124.compatible(p_subject,p_program) or coalesce(vt124.policy(p_program,p_cap),'closed') in ('public','closed') then raise exception 'Revoke denied' using errcode='42501';end if;
 insert into vt124.blocks(subject,program,capability,blocked_by) values(p_subject,p_program,p_cap,auth.uid()) on conflict(subject,program,capability) do update set blocked_by=excluded.blocked_by,blocked_at=now();
 update vt124.grants set revoked_at=now() where subject=p_subject and program=p_program and capability=p_cap and revoked_at is null;
 update vt124.requests set state='revoked',decided_at=now(),decided_by=auth.uid() where subject=p_subject and program=p_program and capability=p_cap and state='approved';
 insert into vt124.audit(actor,action,subject,program,capability) values(auth.uid(),'revoke',p_subject,p_program,p_cap);
end $$;
create function public.vt124_decline(p_request uuid) returns void language plpgsql security definer set search_path='' as $$
declare r vt124.requests%rowtype;
begin
 select * into r from vt124.requests where id=p_request for update;
 if r.id is null or not vt124.staff(r.program) or r.state<>'pending' then raise exception 'Denied' using errcode='42501';end if;
 update vt124.requests set state='declined',decided_at=now(),decided_by=auth.uid() where id=p_request;
 insert into vt124.audit(actor,action,subject,program,capability) values(auth.uid(),'decline',r.subject,r.program,r.capability);
end $$;
create function public.vt124_mod_set(p_uid uuid,p_program text,p_enabled boolean) returns void language plpgsql security definer set search_path='' as $$
begin
 if not coalesce(vt124.is_admin(auth.uid()),false) or not vt124.active_account(auth.uid()) or p_enabled is null or p_uid=auth.uid() or not exists(select 1 from vt124.programs where code=p_program) then raise exception 'Admin MFA required' using errcode='42501';end if;
 if p_enabled then
  if not vt124.active_account(p_uid) or not exists(select 1 from vt124.testers where uid=p_uid and role='reader') then raise exception 'Target not eligible';end if;
  insert into vt124.mods(uid,program) values(p_uid,p_program) on conflict do nothing;
 else delete from vt124.mods where uid=p_uid and program=p_program;
 end if;
 insert into vt124.audit(actor,action,subject,program) values(auth.uid(),case when p_enabled then 'mod_assigned' else 'mod_removed' end,p_uid,p_program);
end $$;
create function public.vt124_admin_queue(p_program text,p_offset int default 0) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not vt124.staff(p_program) then raise exception 'Denied' using errcode='42501';end if;
 return coalesce((select jsonb_agg(to_jsonb(x)) from (select r.id,r.subject,r.capability,r.state,r.created_at,s.full_name,s.kind,s.grade,coalesce(pay.verified,false) payment_verified from vt124.requests r join vt124.subjects s on s.id=r.subject left join vt124.payments pay on pay.subject=r.subject and pay.program=r.program where r.program=p_program order by (r.state='pending') desc,r.created_at desc,r.id limit 50 offset greatest(0,least(coalesce(p_offset,0),100000))) x),'[]'::jsonb);
end $$;
create function public.vt124_pdf_path(p_subject uuid,p_resource text) returns text language sql stable security definer set search_path='' as $$select r.object_path from vt124.pdf_resources r where r.resource_id=p_resource and r.published and vt124.allowed(auth.uid(),p_subject,r.program,'pdf')$$;
-- Separate bucket only: no legacy permissive OR policy. Guardian can download if at least one owned profile is entitled.
create function public.vt124_can_read_object(p_path text) returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from vt124.pdf_resources r cross join vt124.subjects s where r.object_path=p_path and r.published and s.owner_uid=auth.uid() and vt124.allowed(auth.uid(),s.id,r.program,'pdf'))$$;
-- V1.2.5 portal endpoints; no identity data exposed to anonymous readiness check.
create function public.vt125_health() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('version','1.2.5','mode','invite-only-synthetic','catalog_count',(select count(*) from vt124.programs where active),'pdf_count',(select count(*) from vt124.pdf_resources where published))
$$;
create function public.vt125_session() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('role',t.role,'status',t.status,'aal',coalesce(auth.jwt()->>'aal',''),'admin',vt124.is_admin(auth.uid()),'moderator_programs',coalesce((select jsonb_agg(m.program order by m.program) from vt124.mods m where m.uid=t.uid),'[]'::jsonb)) from vt124.testers t where t.uid=auth.uid() and vt124.verified(t.uid)
$$;
create function public.vt125_admin_accounts() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not vt124.is_admin(auth.uid()) then raise exception 'Admin MFA required' using errcode='42501';end if;
 return coalesce((select jsonb_agg(jsonb_build_object('uid',t.uid,'status',t.status,'role',t.role,'name',h.contact_name,'kind',h.kind,'moderator_programs',coalesce((select jsonb_agg(m.program) from vt124.mods m where m.uid=t.uid),'[]'::jsonb)) order by t.created_at) from vt124.testers t left join vt124.households h on h.uid=t.uid where t.enabled),'[]'::jsonb);
end $$;
create function public.vt125_approve(p_uid uuid,p_active boolean) returns void language plpgsql security definer set search_path='' as $$
begin
 if not vt124.is_admin(auth.uid()) or p_uid=auth.uid() or p_active is null then raise exception 'Admin MFA required' using errcode='42501';end if;
 update vt124.testers set status=case when p_active then 'active' else 'suspended' end where uid=p_uid and role='reader' and enabled;
 if not found then raise exception 'No eligible tester';end if;
 insert into vt124.audit(actor,action,subject) values(auth.uid(),case when p_active then 'qa_approve' else 'qa_suspend' end,p_uid);
end $$;
create function public.vt125_access_matrix(p_subject uuid) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if not vt124.owns(p_subject) then raise exception 'Denied' using errcode='42501';end if;
 return coalesce((select jsonb_agg(jsonb_build_object('program',p.code,'capability',c.cap,'allowed',vt124.allowed(auth.uid(),p_subject,p.code,c.cap),'policy',vt124.policy(p.code,c.cap)) order by p.code,c.cap) from vt124.programs p cross join (values('read'),('learn'),('pdf')) c(cap) where vt124.compatible(p_subject,p.code)),'[]'::jsonb);
end $$;
-- Only these public RPCs are exposed. Internal helper schema has no grants.
do $$ declare f record;begin for f in select p.oid::regprocedure as signature from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and (p.proname like 'vt124\_%' escape '\' or p.proname like 'vt125\_%' escape '\') loop execute format('revoke all on function %s from public,anon,authenticated',f.signature);execute format('grant execute on function %s to authenticated',f.signature);end loop;end $$;
grant execute on function public.vt124_catalog(),public.vt125_health() to anon;
commit;
