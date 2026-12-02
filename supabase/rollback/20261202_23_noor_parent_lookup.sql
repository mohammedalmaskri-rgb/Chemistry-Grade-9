-- Rollback 20261202_23_noor_parent_lookup
-- يحذف الدالة والجداول الثلاثة. تنبيه: يحذف بيانات حسابات نور المستوردة (يمكن إعادة استيرادها من ملف المدرسة).
begin;
drop function if exists public.noor_lookup(text);
drop table if exists public.noor_lookup_log;
drop table if exists public.noor_lookup_guard;
drop table if exists public.noor_accounts;
commit;
