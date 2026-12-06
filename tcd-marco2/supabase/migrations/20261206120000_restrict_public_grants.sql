-- O Supabase concede ALL (insert/update/delete/truncate) por padrão nas tabelas do
-- schema public para os papéis anon e authenticated. A aplicação é somente leitura,
-- então o acesso público fica restrito a SELECT.
revoke all on table public.classrooms, public.students from anon, authenticated;
grant select on table public.classrooms, public.students to anon, authenticated;
