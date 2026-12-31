-- Candidate only, not deployed: isolated bucket; never apply to legacy bucket.
-- Use restrictive policy to guard against accidental permissive overlap.
begin;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('vtalent-v124-qa','vtalent-v124-qa',false,26214400,array['application/pdf'])
on conflict(id) do nothing;
create policy vt124_pdf_read on storage.objects for select to authenticated
using(bucket_id='vtalent-v124-qa' and public.vt124_can_read_object(name));
create policy vt124_pdf_guard on storage.objects as restrictive for select to authenticated
using(bucket_id<>'vtalent-v124-qa' or public.vt124_can_read_object(name));
commit;
