-- اختبار 20261202_23_noor_parent_lookup — على نسخة محلية أو قاعدة اختبار فقط. لا يُشغَّل على الإنتاج.
-- Run ONLY against a local copy, AFTER applying migrations/20261202_23_noor_parent_lookup.sql. Rolls back.
\set QUIET on
\set ON_ERROR_STOP on
set client_min_messages = warning;
begin;
insert into public.noor_accounts(civil_id, student_name, class_name, noor_username, noor_password, noor_email)
  values ('11112222', 'طالب اختبار', '9/1', 'zz_noor_user', 'Pw#123', 'zz@example.com');
create temp table t_r(n serial, check_name text, ok boolean);
create or replace function pg_temp.chk(name text, ok boolean) returns void language sql as $$ insert into t_r(check_name, ok) values (name, ok) $$;
create or replace function pg_temp.ip(addr text) returns void language sql as
  $$ select set_config('request.headers', json_build_object('x-forwarded-for', addr || ', 10.0.0.1')::text, true) $$;

select pg_temp.ip('203.0.113.1');
select pg_temp.chk('known id -> ok with credentials',
  (select r->>'status' = 'ok' and r->>'username' = 'zz_noor_user' and r->>'password' = 'Pw#123' and r->>'email' = 'zz@example.com'
     from (select public.noor_lookup('11112222') r) s));
select pg_temp.chk('arabic digits and spaces are normalised',
  (select public.noor_lookup(' ١١١١ ٢٢٢٢ ')->>'status' = 'ok'));
select pg_temp.chk('garbage -> invalid', (select public.noor_lookup('abc')->>'status' = 'invalid'));
select pg_temp.chk('null -> invalid', (select public.noor_lookup(null)->>'status' = 'invalid'));
select pg_temp.chk('unknown id -> not_found', (select public.noor_lookup('99990000')->>'status' = 'not_found'));
select pg_temp.chk('success is logged with civil id', exists (select 1 from public.noor_lookup_log where civil_id = '11112222' and matched and ip = '203.0.113.1'));
select pg_temp.chk('miss is logged without civil id', exists (select 1 from public.noor_lookup_log where not matched and civil_id is null));

-- 5 أرقام غير موجودة -> حظر ساعة حتى للرقم الصحيح
select pg_temp.ip('203.0.113.2');
do $$ begin for i in 1..4 loop perform public.noor_lookup('5555000' || i); end loop; end $$;
select pg_temp.chk('4 misses: still allowed', (select public.noor_lookup('11112222')->>'status' = 'ok'));
select pg_temp.chk('5th miss -> not_found', (select public.noor_lookup('55550009')->>'status' = 'not_found'));
select pg_temp.chk('after 5 misses: IP locked (even for a valid id)', (select public.noor_lookup('11112222')->>'status' = 'busy'));
select pg_temp.chk('lock is about an hour', exists (select 1 from public.noor_lookup_guard where ip = '203.0.113.2' and locked_until > now() + interval '55 minutes'));

-- 10 استعلامات ناجحة ثم يتوقف
select pg_temp.ip('203.0.113.3');
do $$ begin for i in 1..10 loop perform public.noor_lookup('11112222'); end loop; end $$;
select pg_temp.chk('11th lookup in window -> busy', (select public.noor_lookup('11112222')->>'status' = 'busy'));

-- عنوان آخر غير متأثر
select pg_temp.ip('203.0.113.4');
select pg_temp.chk('other IP unaffected', (select public.noor_lookup('11112222')->>'status' = 'ok'));

-- انتهاء الحظر يصفّر العداد
update public.noor_lookup_guard set locked_until = now() - interval '1 second' where ip = '203.0.113.2';
select pg_temp.ip('203.0.113.2');
select pg_temp.chk('expired lock resets', (select public.noor_lookup('11112222')->>'status' = 'ok'));

-- القاطع العام
insert into public.noor_lookup_log(ip, matched) select 'x' || g, false from generate_series(1, 60) g;
select pg_temp.ip('203.0.113.5');
select pg_temp.chk('global breaker: 60 misses/minute -> busy for everyone', (select public.noor_lookup('11112222')->>'status' = 'busy'));

-- anon لا يقرأ الجداول مباشرة
select pg_temp.chk('anon cannot select noor_accounts',
  not has_table_privilege('anon', 'public.noor_accounts', 'select'));
select pg_temp.chk('anon can execute noor_lookup',
  has_function_privilege('anon', 'public.noor_lookup(text)', 'execute'));

\set QUIET off
select case when ok is true then 'PASS' else 'FAIL' end as result, check_name from t_r order by n;
select case when bool_and(coalesce(ok, false)) then 'ALL PASSED' else 'FAILURES' end as summary, count(*) as checks from t_r;
rollback;
