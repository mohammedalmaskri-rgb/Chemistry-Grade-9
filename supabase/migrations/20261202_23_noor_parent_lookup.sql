-- 20261202_23_noor_parent_lookup
-- صفحة أولياء الأمور: يُدخل ولي الأمر الرقم المدني للطالب فيظهر له اسم المستخدم
-- وكلمة المرور والبريد الإلكتروني لحساب الطالب في منصة نور.
--
-- يضيف:
--   1) جدول noor_accounts: بيانات حسابات نور (يُعبَّأ من ملف المدرسة عبر tools/noor_import.py).
--   2) جدول noor_lookup_guard: عدّاد محاولات لكل عنوان IP (لا يحفظ أرقامًا مدنية).
--   3) جدول noor_lookup_log: سجل للاستعلامات الناجحة (للمراجعة عند أي شكوى).
--   4) الدالة noor_lookup(p_civil_id): الطريق الوحيد للقراءة، وتُرجع طالبًا واحدًا فقط.
--
-- الحماية:
--   - الجداول الثلاثة: RLS مفعّل بلا سياسات، ولا صلاحيات لـ anon/authenticated.
--     لا يمكن قراءة الجدول كاملًا من المتصفح؛ القراءة عبر الدالة فقط، رقمًا رقمًا.
--   - لكل IP: 10 استعلامات كحد أقصى خلال 15 دقيقة. وبعد 5 أرقام غير موجودة
--     خلال النافذة نفسها يُحظر الـ IP ساعة كاملة (يمنع تجربة الأرقام بالتتابع).
--   - قاطع عام: إذا تجاوزت الأرقام غير الموجودة 60 في الدقيقة من كل العناوين معًا،
--     تتوقف الصفحة 5 دقائق للجميع (يمنع التخمين الموزّع على عناوين كثيرة).
--
-- Rollback: rollback/20261202_23_noor_parent_lookup.sql
begin;

-- 1) بيانات حسابات نور
create table if not exists public.noor_accounts (
  civil_id       text primary key check (civil_id ~ '^[0-9]{6,12}$'),
  student_name   text,
  class_name     text,
  noor_username  text not null,
  noor_password  text not null,
  noor_email     text,
  updated_at     timestamptz not null default now()
);
alter table public.noor_accounts enable row level security;
revoke all on public.noor_accounts from anon, authenticated;
grant select, insert, update, delete on public.noor_accounts to service_role;

-- 2) عدّاد المحاولات لكل IP
create table if not exists public.noor_lookup_guard (
  ip            text primary key,
  window_start  timestamptz not null default now(),
  lookups       integer not null default 0,
  misses        integer not null default 0,
  locked_until  timestamptz
);
alter table public.noor_lookup_guard enable row level security;
revoke all on public.noor_lookup_guard from anon, authenticated;
grant select, insert, update, delete on public.noor_lookup_guard to service_role;

-- 3) سجل الاستعلامات (ناجحة وفاشلة) — للمراجعة والقاطع العام
create table if not exists public.noor_lookup_log (
  id        bigserial primary key,
  at        timestamptz not null default now(),
  ip        text,
  civil_id  text,          -- يُحفظ فقط عند النجاح
  matched   boolean not null
);
create index if not exists noor_lookup_log_at_idx on public.noor_lookup_log (at);
alter table public.noor_lookup_log enable row level security;
revoke all on public.noor_lookup_log from anon, authenticated;
grant select, insert, update, delete on public.noor_lookup_log to service_role;
grant usage, select on sequence public.noor_lookup_log_id_seq to service_role;

-- 4) دالة الاستعلام
-- تُرجع jsonb: {"status": "ok"|"not_found"|"invalid"|"busy", ...}
create or replace function public.noor_lookup(p_civil_id text)
returns jsonb
language plpgsql
volatile
security definer
set search_path to 'pg_catalog', 'public'
as $function$
declare
  v_now   timestamptz := now();
  v_hdrs  jsonb;
  v_ip    text;
  v_id    text;
  g       public.noor_lookup_guard%rowtype;
  a       public.noor_accounts%rowtype;
  v_global_misses integer;
begin
  -- عنوان الطالب (يمرّره PostgREST في request.headers)
  begin
    v_hdrs := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then
    v_hdrs := null;
  end;
  v_ip := coalesce(
    nullif(trim(v_hdrs ->> 'cf-connecting-ip'), ''),
    nullif(trim(split_part(coalesce(v_hdrs ->> 'x-forwarded-for', ''), ',', 1)), ''),
    'unknown');
  v_ip := left(v_ip, 64);

  -- توحيد الرقم: أرقام عربية/فارسية -> لاتينية، وحذف كل ما ليس رقمًا
  v_id := translate(left(coalesce(p_civil_id, ''), 40),
                    '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789');
  v_id := regexp_replace(v_id, '[^0-9]', '', 'g');
  if v_id !~ '^[0-9]{6,12}$' then
    return jsonb_build_object('status', 'invalid');
  end if;

  -- القاطع العام
  select count(*) into v_global_misses
    from public.noor_lookup_log
   where not matched and at > v_now - interval '1 minute';
  if v_global_misses >= 60 then
    return jsonb_build_object('status', 'busy', 'retry_minutes', 5);
  end if;

  -- حالة هذا الـ IP (مع قفل الصف لتجنّب السباق بين طلبين متزامنين)
  insert into public.noor_lookup_guard (ip, window_start) values (v_ip, v_now)
  on conflict (ip) do nothing;
  select * into g from public.noor_lookup_guard where ip = v_ip for update;

  if g.locked_until is not null and g.locked_until > v_now then
    return jsonb_build_object('status', 'busy',
      'retry_minutes', greatest(1, ceil(extract(epoch from (g.locked_until - v_now)) / 60))::int);
  end if;

  -- نافذة جديدة كل 15 دقيقة
  if g.window_start <= v_now - interval '15 minutes' or g.locked_until is not null then
    g.window_start := v_now; g.lookups := 0; g.misses := 0; g.locked_until := null;
  end if;

  if g.lookups >= 10 then
    update public.noor_lookup_guard
       set window_start = g.window_start, lookups = g.lookups, misses = g.misses, locked_until = null
     where ip = v_ip;
    return jsonb_build_object('status', 'busy',
      'retry_minutes', greatest(1, ceil(extract(epoch from (g.window_start + interval '15 minutes' - v_now)) / 60))::int);
  end if;

  g.lookups := g.lookups + 1;
  select * into a from public.noor_accounts where civil_id = v_id;

  if a.civil_id is null then
    g.misses := g.misses + 1;
    if g.misses >= 5 then
      g.locked_until := v_now + interval '1 hour';
    end if;
    update public.noor_lookup_guard
       set window_start = g.window_start, lookups = g.lookups, misses = g.misses, locked_until = g.locked_until
     where ip = v_ip;
    insert into public.noor_lookup_log (ip, civil_id, matched) values (v_ip, null, false);
    return jsonb_build_object('status', 'not_found');
  end if;

  update public.noor_lookup_guard
     set window_start = g.window_start, lookups = g.lookups, misses = g.misses, locked_until = null
   where ip = v_ip;
  insert into public.noor_lookup_log (ip, civil_id, matched) values (v_ip, v_id, true);

  return jsonb_build_object(
    'status',   'ok',
    'name',     coalesce(a.student_name, ''),
    'class',    coalesce(a.class_name, ''),
    'username', a.noor_username,
    'password', a.noor_password,
    'email',    coalesce(a.noor_email, ''));
end;
$function$;

revoke all on function public.noor_lookup(text) from public;
grant execute on function public.noor_lookup(text) to anon, authenticated;

commit;
