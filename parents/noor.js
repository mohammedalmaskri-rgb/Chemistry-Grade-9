// صفحة أولياء الأمور: الاستعلام عن بيانات حساب منصة نور بالرقم المدني.
// لا توجد أي بيانات طلاب في هذا الملف؛ كل استعلام يمر على الدالة noor_lookup في Supabase
// التي تُرجع طالبًا واحدًا فقط وتحدّ من عدد المحاولات.
(function () {
  'use strict';
  var URL_RPC = 'https://axcfgpfcdrwnsryihulg.supabase.co/rest/v1/rpc/noor_lookup';
  var KEY = 'sb_publishable_1BXmnOOKxAHxVvdMRi8QEw_pBlwX60T';
  var AUTO_CLEAR_MS = 3 * 60 * 1000;

  var $ = function (id) { return document.getElementById(id); };
  var form, input, btn, msg, box, clearTimer, pass = '', passShown = false;

  function renderPass() {
    $('r-pass').textContent = passShown ? pass : (pass ? '••••••••' : '');
    $('toggle').textContent = passShown ? 'إخفاء' : 'إظهار';
  }

  function normalise(s) {
    return String(s || '')
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/\D/g, '');
  }

  function say(text, isErr) {
    msg.textContent = text || '';
    msg.className = 'msg' + (isErr ? ' err' : '');
  }

  function clearResult() {
    clearTimeout(clearTimer);
    box.hidden = true;
    ['r-name', 'r-class', 'r-user', 'r-pass', 'r-email'].forEach(function (id) { $(id).textContent = ''; });
    pass = ''; passShown = false; renderPass();
  }

  function show(d) {
    $('r-name').textContent = d.name || 'بيانات الطالب';
    $('r-class').textContent = d.class ? ('الصف: ' + d.class) : '';
    $('r-user').textContent = d.username || '';
    pass = d.password || ''; passShown = false; renderPass();
    $('r-email').textContent = d.email || '';
    $('email-row').hidden = !d.email;
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    clearTimeout(clearTimer);
    clearTimer = setTimeout(function () {
      clearResult();
      say('مُسحت البيانات من الشاشة تلقائيًا للحفاظ على الخصوصية.');
    }, AUTO_CLEAR_MS);
  }

  function lookup(ev) {
    ev.preventDefault();
    clearResult();
    var id = normalise(input.value);
    if (id.length < 6 || id.length > 12) {
      say('أدخل الرقم المدني بشكل صحيح (أرقام فقط).', true);
      input.focus();
      return;
    }
    btn.disabled = true;
    say('جارٍ البحث…');
    fetch(URL_RPC, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({ p_civil_id: id }),
      cache: 'no-store',
      referrerPolicy: 'no-referrer'
    }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (d) {
      var st = d && d.status;
      if (st === 'ok') { say(''); show(d); input.value = ''; }
      else if (st === 'not_found') say('لم نجد طالبًا بهذا الرقم المدني. تأكد من الرقم، أو تواصل مع إدارة المدرسة.', true);
      else if (st === 'busy') say('محاولات كثيرة. حاول مرة أخرى بعد ' + (d.retry_minutes || 15) + ' دقيقة.', true);
      else say('أدخل الرقم المدني بشكل صحيح (أرقام فقط).', true);
    }).catch(function () {
      say('تعذّر الاتصال. تأكد من الإنترنت وحاول مرة أخرى.', true);
    }).then(function () { btn.disabled = false; });
  }

  function copy(ev) {
    var b = ev.target.closest('button.copy');
    if (!b) return;
    var src = b.getAttribute('data-copy');
    var text = src === 'r-pass' ? pass : $(src).textContent;
    var done = function () { var t = b.textContent; b.textContent = 'تم ✓'; setTimeout(function () { b.textContent = t; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    } else {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    form = $('noor-form'); input = $('civil'); btn = $('go'); msg = $('msg'); box = $('result');
    form.addEventListener('submit', lookup);
    box.addEventListener('click', copy);
    $('toggle').addEventListener('click', function () {
      passShown = !passShown; renderPass();
    });
    $('clear').addEventListener('click', function () { clearResult(); say(''); input.focus(); });
  });
})();
