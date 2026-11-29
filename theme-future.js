// هوية «التعلّم المستقبلي»: طبقة شكل فقط فوق واجهات الطالب والمعلم والإدارة.
// لا تغيّر أي منطق أو بيانات: تضيف أيقونات، وتزيل الإيموجي من بداية العناوين والأزرار، وتجعل شريط الأقسام عائمًا.
// لإلغاء الهوية الجديدة يكفي حذف سطري theme-future.css و theme-future.js من index.html.
(function () {
  'use strict';
  var P = {
    home: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-5.5h4V20"/>',
    megaphone: '<path d="M3.5 10v4c0 .6.4 1 1 1H7l7 4.5v-15L7 9H4.5c-.6 0-1 .4-1 1z"/><path d="M17.5 9a4 4 0 0 1 0 6M19.8 6.6a7.5 7.5 0 0 1 0 10.8"/>',
    book: '<path d="M12 6.6C10 5 7 4.5 3 4.8v13.6c4-.3 7 .2 9 1.8 2-1.6 5-2.1 9-1.8V4.8c-4-.3-7 .2-9 1.8z"/><path d="M12 6.6v13.6"/>',
    file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.5h5"/>',
    clip: '<rect x="5" y="4.2" width="14" height="16.8" rx="2.4"/><path d="M9 4.2V3.4c0-.5.4-.9.9-.9h4.2c.5 0 .9.4.9.9v.8M8.5 10.5h7M8.5 13.7h7M8.5 16.9h4.3"/>',
    chart: '<path d="M3.5 20.5h17"/><path d="M6.5 17V12M12 17V7.5M17.5 17V4.5"/>',
    flask: '<path d="M9.3 3h5.4M10.2 3v5.9L5 17.6a2.3 2.3 0 0 0 2 3.4h10a2.3 2.3 0 0 0 2-3.4l-5.2-8.7V3"/><path d="M7 15h10"/>',
    check: '<circle cx="12" cy="12" r="8.8"/><path d="m8.2 12.2 2.6 2.6 5-5.4"/>',
    folder: '<path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4.2l2 2.2H19a1.5 1.5 0 0 1 1.5 1.5v9.8A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
    help: '<path d="M12 3.3c5 0 8.8 3.4 8.8 7.6S17 18.5 12 18.5c-1 0-1.9-.1-2.8-.4l-4.4 2.4 1-3.6C4.1 15.5 3.2 13.3 3.2 10.9 3.2 6.7 7 3.3 12 3.3z"/><path d="M9.8 8.8a2.3 2.3 0 1 1 3.1 2.1c-.6.3-.9.8-.9 1.4v.4M12 15.1v.2"/>',
    msg: '<path d="M20.5 11.5c0 4.1-3.8 7.4-8.5 7.4-1.2 0-2.3-.2-3.3-.6L4 19.8l1.2-3.6c-1.1-1.3-1.7-2.9-1.7-4.7 0-4.1 3.8-7.4 8.5-7.4s8.5 3.3 8.5 7.4z"/>',
    play: '<rect x="2.8" y="5" width="18.4" height="14" rx="3"/><path d="m10.2 9.2 4.6 2.8-4.6 2.8z"/>',
    spark: '<path d="M12 3.5c.5 4.3 2.2 6 6.5 6.5-4.3.5-6 2.2-6.5 6.5-.5-4.3-2.2-6-6.5-6.5 4.3-.5 6-2.2 6.5-6.5z"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    bell: '<path d="M6 9.5a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15.5 6 9.5z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    target: '<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r=".9"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.2M12 16.8v.2"/>',
    layers: '<path d="m12 3.5 8.5 4.7-8.5 4.7-8.5-4.7z"/><path d="m3.5 12.4 8.5 4.7 8.5-4.7"/><path d="m3.5 16.3 8.5 4.7 8.5-4.7"/>',
    table: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 4.9a3.2 3.2 0 0 1 0 6.2M17.5 14.2c2 .6 3.5 2.6 3.5 5.3"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    key: '<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M16.5 6.5l2.5 2.5M14.5 8.5l2 2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/>',
    teacher: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/><path d="m9.5 16.5 2.5 2 2.5-2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>'
  };
  var MAP = {
    's-ann': 'megaphone', 's-lessons': 'book', 's-study': 'file', 's-homework': 'clip', 's-grades': 'chart', 's-lab': 'flask', 's-tests': 'check', 's-files': 'folder', 's-bank': 'help', 's-ask': 'msg', 's-mt-videos': 'play', 's-videos': 'play', 's-games': 'spark',
    't-progress': 'pin', 't-support': 'bell', 't-topics': 'target', 't-misc': 'alert', 't-lessons': 'book', 't-ann': 'megaphone', 't-experiments': 'flask', 't-study': 'file', 't-bank': 'help', 't-content': 'layers', 't-grades': 'chart', 't-gradebook': 'table', 't-questions': 'msg', 't-points': 'star', 't-students': 'users', 't-logins': 'eye', 't-behavior': 'list', 't-recovery': 'key', 't-account': 'gear', 't-mt-videos': 'play', 't-videos': 'play', 't-games': 'spark',
    'a-overview': 'grid', 'a-students': 'users', 'a-grades': 'chart', 'a-teachers': 'teacher', 'a-behavior': 'bell', 'a-account': 'shield'
  };
  function svg(name, size) {
    return '<svg class="fx-ic" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.spark) + '</svg>';
  }
  var LEAD = /^[\s‍️]*(?:[←-⯿〰〽㊗㊙©®]|\p{Extended_Pictographic})(?:[‍️⃣]|[\u{1F3FB}-\u{1F3FF}]|\p{Extended_Pictographic})*\s*/u;
  function stripLead(el) {
    // يزيل الإيموجي من أول نص في العنصر فقط، ويترك الباقي كما هو
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      if (!n.nodeValue.trim()) continue;
      var v = n.nodeValue.replace(LEAD, '');
      if (v !== n.nodeValue && v.trim()) n.nodeValue = v;
      return;
    }
  }
  function decorateNav(btn) {
    if (btn.querySelector(':scope > .fx-ic')) return;
    var label = (btn.textContent || '').replace(LEAD, '').trim();
    if (!label) return;
    btn.innerHTML = svg(MAP[btn.dataset.sec] || 'spark', 21) + '<span class="fx-lbl"></span>';
    btn.lastChild.textContent = label;
    btn.setAttribute('data-fx-label', label);
    btn.setAttribute('aria-label', label);
  }
  function decorateHeading(sec) {
    var h = sec.querySelector(':scope > h2, :scope > .rg-head > h2, :scope .lessons-shell h2');
    if (!h || h.querySelector('.fx-hic')) return;
    stripLead(h);
    var span = document.createElement('span');
    span.className = 'fx-hic';
    span.innerHTML = svg(MAP[sec.id] || 'spark', 21);
    h.insertBefore(span, h.firstChild);
  }
  function decorateBrand() {
    var b = document.querySelector('header.top .brand');
    if (!b) return;
    if (!b.querySelector('.fx-orb')) {
      stripLead(b);
      var o = document.createElement('span');
      o.className = 'fx-orb';
      o.innerHTML = svg('atom', 22);
      b.insertBefore(o, b.firstChild);
    } else {
      var t = b.childNodes[1];
      if (t && t.nodeType === 3) { var v = t.nodeValue.replace(LEAD, ''); if (v !== t.nodeValue) t.nodeValue = v; }
    }
  }

  // ===== تقسيم أزرار الأقسام: أعلى (تبويبات رئيسية) + يمين (أيقونات) + أسفل =====
  // الأزرار الأصلية تبقى في مكانها (مخفية) لأن منطق المنصة يعتمد عليها؛ هنا نعرض نسخًا مرتبطة بها.
  var GROUPS = {
    student: { top: ['s-lessons', 's-study', 's-bank', 's-mt-videos', 's-videos', 's-lab'], side: ['s-homework', 's-grades', 's-tests', 's-files', 's-games'], bottom: ['s-ann', 's-ask'] },
    teacher: { top: ['t-progress', 't-lessons', 't-study', 't-bank', 't-content', 't-experiments', 't-mt-videos', 't-videos', 't-games'], side: ['t-gradebook', 't-points', 't-students', 't-logins', 't-behavior', 't-support', 't-topics', 't-misc'], bottom: ['t-ann', 't-questions', 't-recovery', 't-account'] },
    admin: { top: ['a-overview', 'a-students', 'a-grades', 'a-teachers'], side: ['a-behavior'], bottom: ['a-account'] }
  };
  // أقسام مخفية بطلب المعلم (الكود باقٍ، فقط الزر لا يظهر). «الدرجات» يغني عنها «سجل الدرجات».
  var HIDDEN_SECS = ['t-grades', 't-videos', 's-videos', 't-recovery'];
  // أقسام تُعرض داخل قسم آخر بدل زر مستقل: الفيديوهات القديمة داخل الفيديوهات، واسترجاع حساب الطالب داخل الحساب
  var MERGE = { 't-mt-videos': ['t-videos'], 't-account': ['t-recovery'] };
  var LABELS = { 't-account': 'الحساب والإعدادات' };
  var HOME = { student: 's-ann', teacher: 't-progress', admin: 'a-overview' };
  var VIEWS = [['studentView', 'studentNav', 'student'], ['teacherView', 'teacherNav', 'teacher'], ['adminView', 'adminNav', 'admin']];
  var mobileMq = window.matchMedia ? window.matchMedia('(max-width: 760px)') : { matches: false };
  var lastSig = '';
  function bar(cls, label) {
    var el = document.querySelector('.' + cls);
    if (!el) { el = document.createElement('nav'); el.className = cls; el.setAttribute('aria-label', label); }
    return el;
  }
  function syncSplit() {
    var cur = null;
    VIEWS.forEach(function (v) { var view = document.getElementById(v[0]); if (view && !view.classList.contains('hide')) cur = v; });
    var top = bar('fx-split-top', 'الأقسام الرئيسية'), side = bar('fx-split-side', 'أقسام المتابعة'), bottom = bar('fx-split-bottom', 'التواصل والحساب');
    var header = document.querySelector('header.top');
    if (header && top.parentNode !== header) header.insertBefore(top, document.getElementById('logoutBtn'));
    if (side.parentNode !== document.body) document.body.appendChild(side);
    if (bottom.parentNode !== document.body) document.body.appendChild(bottom);
    if (!cur) { top.hidden = side.hidden = bottom.hidden = true; lastSig = ''; return; }
    if (document.body.getAttribute('data-fx-role') !== cur[2]) document.body.setAttribute('data-fx-role', cur[2]);
    var nav = document.getElementById(cur[1]);
    // الافتتاحية (الترحيب والأرقام) تظهر في القسم الأول فقط؛ بقية الأقسام تبدأ من الأعلى مباشرة
    var activeBtn = nav && nav.querySelector('button[data-sec].active');
    var home = activeBtn ? (HOME[cur[2]] === activeBtn.dataset.sec ? '1' : '0') : '1';
    if (document.body.getAttribute('data-fx-home') !== home) document.body.setAttribute('data-fx-home', home);
    var btns = nav ? [].slice.call(nav.querySelectorAll('button[data-sec]')) : [];
    var visible = btns.filter(function (b) { return HIDDEN_SECS.indexOf(b.dataset.sec) === -1 && b.style.display !== 'none' && !b.hidden && !b.classList.contains('hide'); });
    var g = GROUPS[cur[2]], mobile = mobileMq.matches;
    var sig = cur[2] + '|' + mobile + '|' + visible.map(function (b) { return b.dataset.sec + ':' + (b.getAttribute('data-fx-label') || b.textContent.trim()) + ':' + b.classList.contains('active'); }).join(',');
    if (sig === lastSig) return;
    lastSig = sig;
    var lists = { top: [], side: [], bottom: [] };
    visible.forEach(function (b) {
      var where = g.top.indexOf(b.dataset.sec) > -1 ? 'top' : g.side.indexOf(b.dataset.sec) > -1 ? 'side' : 'bottom';
      if (mobile && where === 'side') where = 'bottom';
      lists[where].push(b);
    });
    [['top', top], ['side', side], ['bottom', bottom]].forEach(function (pair) {
      var host = pair[1], items = lists[pair[0]];
      host.textContent = '';
      host.hidden = !items.length;
      items.forEach(function (real) {
        var label = LABELS[real.dataset.sec] || real.getAttribute('data-fx-label') || real.textContent.replace(LEAD, '').trim();
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'fx-p' + (real.classList.contains('active') ? ' active' : '');
        b.setAttribute('data-fx-target', real.dataset.sec);
        b.setAttribute('data-fx-label', label);
        b.setAttribute('aria-label', label);
        if (real.classList.contains('active')) b.setAttribute('aria-current', 'page');
        b.innerHTML = svg(MAP[real.dataset.sec] || 'spark', pair[0] === 'side' ? 20 : 18) + '<span class="fx-lbl"></span>';
        b.lastChild.textContent = label;
        b.addEventListener('click', function () {
          (MERGE[real.dataset.sec] || []).forEach(function (sec) { var extra = nav.querySelector('button[data-sec="' + sec + '"]'); if (extra && extra.style.display !== 'none') extra.click(); });
          real.click();
          setTimeout(function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 30);
        });
        host.appendChild(b);
      });
      var act = host.querySelector('.fx-p.active');
      if (act && host.scrollWidth > host.clientWidth) act.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    buildDrawer(visible, g, nav);
  }

  function mergeVideos() {
    Object.keys(MERGE).forEach(function (mainId) {
      var main = document.getElementById(mainId);
      if (!main) return;
      MERGE[mainId].forEach(function (oldId) {
        var old = document.getElementById(oldId);
        if (!old) return;
        if (old.parentElement !== main) { main.appendChild(old); old.classList.add('fx-merged'); }
        var btn = document.querySelector('.nav button[data-sec="' + oldId + '"]');
        var off = !btn || btn.style.display === 'none';
        if (off !== old.hasAttribute('data-fx-off')) { if (off) old.setAttribute('data-fx-off', ''); else old.removeAttribute('data-fx-off'); }
      });
    });
    // بطاقة «مظهر المنصة» داخل حساب المعلم وأمان حساب المشرف
    ['t-account', 'a-account'].forEach(function (id) {
      var sec = document.getElementById(id);
      if (!sec || sec.querySelector(':scope > .fx-mode-card')) return;
      var card = document.createElement('div');
      card.className = 'fx-mode-card';
      card.innerHTML = '<div><b>مظهر المنصة</b><small>يُحفظ الاختيار على هذا الجهاز</small></div><div class="fx-mode-seg" role="group" aria-label="مظهر المنصة"><button type="button" data-fx-mode="light">فاتح</button><button type="button" data-fx-mode="dark">داكن</button></div>';
      card.addEventListener('click', function (e) { var b = e.target.closest('[data-fx-mode]'); if (b) setTheme(b.getAttribute('data-fx-mode') === 'dark'); });
      var h = sec.querySelector(':scope > h2');
      sec.insertBefore(card, h ? h.nextSibling : sec.firstChild);
      applyTheme(document.documentElement.classList.contains('fx-dark'));
    });
  }
  var MOON = '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>', SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>';
  function themeIcon(dark) { return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (dark ? SUN : MOON) + '</svg>'; }
  function applyTheme(dark) {
    document.documentElement.classList.toggle('fx-dark', dark);
    var b = document.querySelector('.fx-theme-btn');
    if (b) { b.innerHTML = themeIcon(dark); var l = dark ? 'الوضع الفاتح' : 'الوضع الداكن'; b.setAttribute('aria-label', l); b.title = l; b.setAttribute('aria-pressed', String(dark)); }
    document.querySelectorAll('[data-fx-mode]').forEach(function (m) { m.setAttribute('aria-pressed', String((m.getAttribute('data-fx-mode') === 'dark') === dark)); });
  }
  function setTheme(dark) {
    try { localStorage.setItem('rawafidTheme', dark ? 'dark' : 'light'); } catch (e) {}
    applyTheme(dark);
  }
  function ensureThemeBtn() {
    var header = document.querySelector('header.top');
    if (!header || header.querySelector('.fx-theme-btn')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'fx-theme-btn';
    b.addEventListener('click', function () { setTheme(!document.documentElement.classList.contains('fx-dark')); });
    header.insertBefore(b, document.getElementById('logoutBtn'));
    applyTheme(document.documentElement.classList.contains('fx-dark'));
  }

  // ===== قائمة الجوال (☰): كل الأقسام في لوحة جانبية بدل التبويبات والشريط السفلي =====
  var GROUP_TITLES = { top: 'الأقسام الرئيسية', side: 'المتابعة', bottom: 'التواصل والحساب' };
  function ensureDrawer() {
    var header = document.querySelector('header.top');
    var btn = document.querySelector('.fx-menu-btn');
    if (header && !btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fx-menu-btn';
      btn.setAttribute('aria-label', 'كل الأقسام');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'fxDrawer');
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      btn.addEventListener('click', function () { openDrawer(true); });
      header.insertBefore(btn, header.firstChild);
    }
    var d = document.getElementById('fxDrawer');
    if (!d) {
      var scrim = document.createElement('div');
      scrim.className = 'fx-scrim';
      scrim.addEventListener('click', function () { openDrawer(false); });
      d = document.createElement('aside');
      d.id = 'fxDrawer';
      d.className = 'fx-drawer';
      d.setAttribute('role', 'dialog');
      d.setAttribute('aria-modal', 'true');
      d.setAttribute('aria-label', 'كل الأقسام');
      d.innerHTML = '<div class="fx-drawer-h"><b>الأقسام</b><button type="button" class="fx-drawer-x" aria-label="إغلاق"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="fx-drawer-body"></div>';
      d.querySelector('.fx-drawer-x').addEventListener('click', function () { openDrawer(false); });
      document.body.appendChild(scrim);
      document.body.appendChild(d);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('fx-drawer-open')) openDrawer(false); });
    }
    return d;
  }
  function openDrawer(on) {
    document.body.classList.toggle('fx-drawer-open', on);
    var btn = document.querySelector('.fx-menu-btn');
    if (btn) btn.setAttribute('aria-expanded', String(on));
    if (on) { var a = document.querySelector('#fxDrawer .fx-d.active') || document.querySelector('#fxDrawer .fx-d'); if (a) a.focus(); }
    else if (btn && btn.offsetParent) btn.focus();
  }
  function buildDrawer(visible, g, nav) {
    var d = ensureDrawer(), body = d.querySelector('.fx-drawer-body');
    body.textContent = '';
    ['top', 'side', 'bottom'].forEach(function (key) {
      var items = visible.filter(function (b) {
        var where = g.top.indexOf(b.dataset.sec) > -1 ? 'top' : g.side.indexOf(b.dataset.sec) > -1 ? 'side' : 'bottom';
        return where === key;
      });
      if (!items.length) return;
      var sec = document.createElement('div');
      sec.className = 'fx-d-group';
      var h = document.createElement('div');
      h.className = 'fx-d-title';
      h.textContent = GROUP_TITLES[key];
      sec.appendChild(h);
      items.forEach(function (real) {
        var label = LABELS[real.dataset.sec] || real.getAttribute('data-fx-label') || real.textContent.replace(LEAD, '').trim();
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'fx-d' + (real.classList.contains('active') ? ' active' : '');
        if (real.classList.contains('active')) b.setAttribute('aria-current', 'page');
        b.innerHTML = svg(MAP[real.dataset.sec] || 'spark', 20) + '<span></span>';
        b.lastChild.textContent = label;
        b.addEventListener('click', function () {
          (MERGE[real.dataset.sec] || []).forEach(function (x) { var extra = nav.querySelector('button[data-sec="' + x + '"]'); if (extra && extra.style.display !== 'none') extra.click(); });
          real.click();
          openDrawer(false);
          setTimeout(function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 30);
        });
        sec.appendChild(b);
      });
      body.appendChild(sec);
    });
  }
  var busy = false, queued = false;
  function run() {
    queued = false;
    if (!document.body.classList.contains('fx-app')) return;
    busy = true;
    try {
      document.querySelectorAll('.nav button[data-sec]').forEach(decorateNav);
      document.querySelectorAll('#studentView .section[id], #teacherView .section[id], #adminView .section[id]').forEach(decorateHeading);
      document.querySelectorAll('#studentView .btn, #teacherView .btn, #adminView .btn, #studentView .badge, #teacherView .badge, #adminView .badge, #studentView h3, #teacherView h3, #adminView h3, .student-profile-card .profile-kicker, .lesson-progress .badge').forEach(stripLead);
      decorateBrand();
      mergeVideos();
      ensureThemeBtn();
      syncSplit();
      document.querySelectorAll('#studentContextBar b, #teacherContextBar b, .profile-points, .today-card h2, .lessons-kicker, .lesson-progress h3').forEach(stripLead);
      var w = document.getElementById('studentWelcome');
      if (w) { var t = w.textContent.replace(/\s*(?:\p{Extended_Pictographic}[\u200d\ufe0f]*)+\s*$/u, ''); if (t !== w.textContent && t.trim()) w.textContent = t; }
    } finally {
      busy = false;
    }
  }
  function schedule() {
    if (busy || queued) return;
    queued = true;
    requestAnimationFrame(run);
  }
  function syncMode() {
    var on = !document.body.classList.contains('login-screen');
    document.body.classList.toggle('fx-app', on);
    if (on) schedule(); else { lastSig = ''; document.querySelectorAll('.fx-split-top,.fx-split-side,.fx-split-bottom').forEach(function (n) { n.hidden = true; }); }
  }
  function centerActive(nav) {
    var a = nav && nav.querySelector('button.active');
    if (a && nav.scrollWidth > nav.clientWidth) {
      var r = a.getBoundingClientRect(), n = nav.getBoundingClientRect();
      nav.scrollBy({ left: (r.left + r.width / 2) - (n.left + n.width / 2), behavior: 'smooth' });
    }
  }
  try { if (localStorage.getItem('rawafidTheme') === 'dark') document.documentElement.classList.add('fx-dark'); } catch (e) {}
  function boot() {
    if (!document.querySelector('.fx-sky')) {
      var sky = document.createElement('div');
      sky.className = 'fx-sky';
      sky.setAttribute('aria-hidden', 'true');
      sky.innerHTML = '<i></i><i></i><i></i><i></i><b></b>';
      document.body.insertBefore(sky, document.body.firstChild);
    }
    syncMode();
    new MutationObserver(syncMode).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(function (list) {
      if (busy) return;
      for (var i = 0; i < list.length; i++) {
        if (list[i].type === 'childList' || list[i].type === 'characterData') { schedule(); return; }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var t = list[i].target;
        if (t.matches && (t.matches('.nav button[data-sec]') || t.matches('#studentView,#teacherView,#adminView'))) { schedule(); return; }
      }
    }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style', 'hidden'] });
    if (mobileMq.addEventListener) mobileMq.addEventListener('change', function () { lastSig = ''; schedule(); });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.nav button[data-sec]');
      if (b) setTimeout(function () { centerActive(b.parentElement); window.scrollTo({ top: 0, behavior: 'smooth' }); }, 30);
    }, true);
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
