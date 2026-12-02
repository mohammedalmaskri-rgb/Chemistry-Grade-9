# -*- coding: utf-8 -*-
"""يحوّل ملف حسابات منصة نور (Excel أو CSV) إلى ملف SQL يُلصق في Supabase > SQL Editor.

usage:
    python3 tools/noor_import.py noor.xlsx            > noor_import.sql
    python3 tools/noor_import.py noor.csv --replace   > noor_import.sql

يتعرّف على الأعمدة من عناوينها (عربي أو إنجليزي):
    الرقم المدني | اسم المستخدم | كلمة المرور | البريد الإلكتروني | اسم الطالب (اختياري) | الصف (اختياري)

--replace : يحذف كل الحسابات القديمة قبل الإدخال (عند رفع ملف العام الجديد كاملًا).
بدونه     : يضيف الجديد ويحدّث الموجود فقط.

تنبيه: الملف الناتج يحتوي كلمات مرور. لا ترفعه إلى GitHub، واحذفه بعد التنفيذ.
"""
import csv, os, re, sys

COLS = {
    'civil_id':      r'مدني|الرقم الوطني|رقم الهوي|رقم البطاق|civil|national',
    'noor_username': r'مستخدم|user|login',
    'noor_password': r'كلم.*(سر|مرور)|رمز|password|pass',
    'noor_email':    r'بريد|ايميل|إيميل|mail',
    'student_name':  r'اسم|name',
    'class_name':    r'صف|شعب|فصل|class|grade',
}
ORDER = ['civil_id', 'noor_username', 'noor_password', 'noor_email', 'student_name', 'class_name']
AR_DIGITS = str.maketrans('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹', '01234567890123456789')


def read_rows(path):
    if path.lower().endswith(('.xlsx', '.xlsm')):
        import openpyxl
        ws = openpyxl.load_workbook(path, read_only=True, data_only=True).active
        return [[('' if c is None else str(c)).strip() for c in row] for row in ws.iter_rows(values_only=True)]
    raw = open(path, 'rb').read()
    for enc in ('utf-8-sig', 'cp1256'):
        try:
            text = raw.decode(enc); break
        except UnicodeDecodeError:
            continue
    dialect = csv.Sniffer().sniff(text[:4096], delimiters=',;\t')
    return [[c.strip() for c in r] for r in csv.reader(text.splitlines(), dialect)]


def map_header(header):
    mapping, used = {}, set()
    for key in ORDER:  # ترتيب مهم: "اسم المستخدم" قبل "اسم الطالب"
        for i, h in enumerate(header):
            if i in used:
                continue
            if re.search(COLS[key], h.lower()):
                mapping[key] = i; used.add(i); break
    return mapping


def clean_id(v):
    v = str(v).translate(AR_DIGITS)
    if re.fullmatch(r'\d+\.0', v):  # Excel قد يحفظ الرقم كعدد عشري
        v = v[:-2]
    return re.sub(r'\D', '', v)


def q(v):
    return 'null' if v in (None, '') else "'" + str(v).replace("'", "''") + "'"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1 or not os.path.exists(args[0]):
        sys.exit(__doc__)
    rows = [r for r in read_rows(args[0]) if any(r)]
    hdr_idx = next((i for i, r in enumerate(rows[:10]) if len(map_header(r)) >= 3), None)
    if hdr_idx is None:
        sys.exit('لم أجد صف العناوين. تأكد أن الملف فيه أعمدة: الرقم المدني، اسم المستخدم، كلمة المرور.')
    m = map_header(rows[hdr_idx])
    for need in ('civil_id', 'noor_username', 'noor_password'):
        if need not in m:
            sys.exit('عمود ناقص: ' + need + ' — العناوين الموجودة: ' + ' | '.join(rows[hdr_idx]))
    print('الأعمدة: ' + ', '.join('%s=%s' % (k, rows[hdr_idx][i]) for k, i in m.items()), file=sys.stderr)

    seen, values, skipped = set(), [], []
    for n, r in enumerate(rows[hdr_idx + 1:], start=hdr_idx + 2):
        get = lambda k: (r[m[k]].strip() if k in m and m[k] < len(r) else '')
        cid, user, pw = clean_id(get('civil_id')), get('noor_username'), get('noor_password')
        if not re.fullmatch(r'\d{6,12}', cid) or not user or not pw:
            skipped.append(n); continue
        if cid in seen:
            print('تحذير: الرقم المدني مكرر في السطر %d (أُخذ الأخير)' % n, file=sys.stderr)
            values = [v for v in values if v[0] != cid]
        seen.add(cid)
        values.append((cid, get('student_name'), get('class_name'), user, pw, get('noor_email')))

    if skipped:
        print('سطور تُركت لنقص البيانات: ' + ', '.join(map(str, skipped)), file=sys.stderr)
    if not values:
        sys.exit('لا توجد صفوف صالحة.')

    out = ['-- استيراد حسابات منصة نور (%d طالب). لا ترفع هذا الملف إلى GitHub.' % len(values), 'begin;']
    if '--replace' in sys.argv:
        out.append('delete from public.noor_accounts;')
    out.append('insert into public.noor_accounts (civil_id, student_name, class_name, noor_username, noor_password, noor_email) values')
    out.append(',\n'.join('  (' + ', '.join(q(x) for x in v) + ')' for v in values))
    out.append('on conflict (civil_id) do update set student_name = excluded.student_name, class_name = excluded.class_name,'
               ' noor_username = excluded.noor_username, noor_password = excluded.noor_password,'
               ' noor_email = excluded.noor_email, updated_at = now();')
    out.append('commit;')
    print('\n'.join(out))
    print('تم: %d طالب.' % len(values), file=sys.stderr)


if __name__ == '__main__':
    main()
