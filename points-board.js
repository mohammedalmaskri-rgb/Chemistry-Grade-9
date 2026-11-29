// نقاط الطالب على شكل دائرة تمتلئ، وأفضل 5 طلاب في الشعبة للمادة الحالية مع ترتيب الطالب.
// قراءة فقط: يستدعي portal_student_mt_leaderboard ولا يغيّر أي بيانات.
(function () {
  'use strict';
  var CSS = '' +
    '.pb-card{margin:16px 0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:28px;align-items:center;padding:22px 26px!important}' +
    '.pb-ring{position:relative;width:150px;height:150px;flex:none}' +
    '.pb-ring svg{width:100%;height:100%;transform:rotate(-90deg)}' +
    '.pb-ring .bg{fill:none;stroke:rgba(127,140,170,.22);stroke-width:11}' +
    '.pb-ring .fg{fill:none;stroke:url(#pbGrad);stroke-width:11;stroke-linecap:round;transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)}' +
    '.pb-ring .glow{fill:none;stroke:url(#pbGrad);stroke-width:11;stroke-linecap:round;opacity:.35;filter:blur(6px);transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)}' +
    '.pb-core{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.2}' +
    '.pb-core b{font-size:34px;font-weight:600;font-variant-numeric:tabular-nums}' +
    '.pb-core small{font-size:13px;opacity:.8}' +
    '.pb-dots{position:absolute;inset:0;pointer-events:none}' +
    '.pb-dots i{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:rgb(var(--fx-a1));box-shadow:0 0 10px rgb(var(--fx-a1));opacity:0}' +
    '.pb-ring.gather .pb-dots i{animation:pbGather 1.1s cubic-bezier(.2,.8,.2,1) both}' +
    '@keyframes pbGather{0%{opacity:0;transform:rotate(var(--a)) translateY(-120px) scale(.6)}35%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(0) scale(.2)}}' +
    '.pb-side{display:flex;flex-direction:column;gap:12px;min-width:0;max-width:560px}' +
    '.pb-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap}' +
    '.pb-head h3{margin:0;font-size:18px}' +
    '.pb-rank{font-size:14px;padding:5px 12px;border-radius:999px;background:rgba(var(--fx-a1),.14);white-space:nowrap}' +
    '.pb-rank b{font-variant-numeric:tabular-nums}' +
    '.pb-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}' +
    '.pb-list li{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:12px;align-items:center;padding:7px 10px;border-radius:14px;transition:background .25s}' +
    '.pb-list li.me{background:linear-gradient(90deg,rgba(var(--fx-a1),.2),rgba(var(--fx-a2),.14));box-shadow:inset 0 0 0 1px rgba(var(--fx-a1),.35)}' +
    '.pb-n{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:13px;font-weight:600;background:rgba(127,140,170,.2);font-variant-numeric:tabular-nums}' +
    '.pb-list li.r1 .pb-n{background:linear-gradient(135deg,#ffe08a,#f5b83d);color:#3b2600}' +
    '.pb-list li.r2 .pb-n{background:linear-gradient(135deg,#eef2f7,#b8c2d0);color:#1d2430}' +
    '.pb-list li.r3 .pb-n{background:linear-gradient(135deg,#f3c29b,#c98552);color:#2e1605}' +
    '.pb-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.pb-pts{font-variant-numeric:tabular-nums;font-weight:600}' +
    '.pb-gap{text-align:center;opacity:.6;letter-spacing:4px;line-height:1}' +
    '.pb-empty{opacity:.8;font-size:14px}' +
    '@media (max-width:640px){.pb-card{grid-template-columns:1fr;justify-items:center;text-align:center;gap:18px}.pb-side{width:100%;text-align:start}}' +
    '@media (prefers-reduced-motion:reduce){.pb-ring .fg,.pb-ring .glow{transition:none}.pb-ring.gather .pb-dots i{animation:none}}' +
    '.fx-app .profile-points.pb-hidden{display:none!important}';
  var st = document.createElement('style');
  st.id = 'pointsBoardStyles';
  st.textContent = CSS;
  document.head.appendChild(st);

  var R = 64, C = 2 * Math.PI * R, last = null, busy = false;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function num(v) { return Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: 1 }); }
  function ensureCard() {
    var view = document.getElementById('studentView');
    if (!view) return null;
    var card = document.getElementById('pointsBoard');
    if (card) return card;
    card = el('section', 'card pb-card');
    card.id = 'pointsBoard';
    card.setAttribute('aria-label', 'نقاطي وترتيبي في الشعبة');
    var dots = '';
    for (var i = 0; i < 10; i++) dots += '<i style="--a:' + (i * 36) + 'deg;animation-delay:' + (i * 0.05) + 's"></i>';
    card.innerHTML = '<div class="pb-ring" role="img"><svg viewBox="0 0 150 150" aria-hidden="true"><defs><linearGradient id="pbGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:rgb(var(--fx-a1,103,227,247))"/><stop offset="1" style="stop-color:rgb(var(--fx-a2,169,156,255))"/></linearGradient></defs>' +
      '<circle class="bg" cx="75" cy="75" r="' + R + '"/><circle class="glow" cx="75" cy="75" r="' + R + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/><circle class="fg" cx="75" cy="75" r="' + R + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg>' +
      '<div class="pb-dots">' + dots + '</div><div class="pb-core"><b class="pb-val">0</b><small>نقطة</small></div></div>' +
      '<div class="pb-side"><div class="pb-head"><h3>أفضل 5 في الشعبة</h3><span class="pb-rank"></span></div><ol class="pb-list"></ol></div>';
    var grid = view.querySelector(':scope > .grid');
    if (grid && grid.nextSibling) view.insertBefore(card, grid.nextSibling); else view.appendChild(card);
    return card;
  }
  function countUp(node, to) {
    var from = Number(node.dataset.v || 0), t0 = performance.now(), d = 1200;
    node.dataset.v = to;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { node.textContent = num(to); return; }
    (function step(t) {
      var k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3);
      node.textContent = num(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function render(rows, myPts) {
    var card = ensureCard();
    if (!card) return;
    var me = rows.filter(function (r) { return r.is_me; })[0];
    var pts = me ? Number(me.total_points) : Number(myPts || 0);
    var top = rows.length ? Math.max.apply(null, rows.map(function (r) { return Number(r.total_points) || 0; })) : 0;
    var pct = top > 0 ? Math.max(0, Math.min(1, pts / top)) : 0;
    var ring = card.querySelector('.pb-ring');
    ring.querySelectorAll('.fg,.glow').forEach(function (c) { c.setAttribute('stroke-dashoffset', String(C * (1 - pct))); });
    ring.setAttribute('aria-label', num(pts) + ' نقطة');
    ring.classList.remove('gather'); void ring.offsetWidth; ring.classList.add('gather');
    countUp(card.querySelector('.pb-val'), pts);
    var rank = card.querySelector('.pb-rank');
    rank.textContent = '';
    if (me) { rank.appendChild(document.createTextNode('ترتيبك ')); rank.appendChild(el('b', null, String(me.rank_no))); rank.appendChild(document.createTextNode(' من ' + me.class_size)); }
    var list = card.querySelector('.pb-list');
    list.textContent = '';
    var topRows = rows.filter(function (r, i) { return i < 5 && Number(r.total_points) > 0; });
    if (!topRows.length) list.appendChild(el('li', 'pb-empty', 'لا توجد نقاط في الشعبة بعد. أجب عن أسئلة بنك الأسئلة لتجمع أول نقاطك.'));
    topRows.forEach(function (r) { list.appendChild(row(r)); });
    if (me && topRows.indexOf(me) === -1) {
      if (topRows.length) list.appendChild(el('li', 'pb-gap', '•••'));
      list.appendChild(row(me));
    }
  }
  function row(r) {
    var li = el('li', (r.is_me ? 'me ' : '') + (r.rank_no <= 3 && Number(r.total_points) > 0 ? 'r' + r.rank_no : ''));
    li.appendChild(el('span', 'pb-n', String(r.rank_no)));
    li.appendChild(el('span', 'pb-name', r.is_me ? r.display_name + ' (أنت)' : r.display_name));
    li.appendChild(el('span', 'pb-pts', num(r.total_points)));
    return li;
  }
  async function refresh() {
    if (busy) return;
    var view = document.getElementById('studentView');
    if (!view || view.classList.contains('hide')) return;
    if (typeof studentToken === 'undefined' || !studentToken || typeof rpc !== 'function') return;
    var code = typeof studentSubjectCode !== 'undefined' ? studentSubjectCode : null;
    var ptsEl = document.getElementById('studentPoints');
    var key = code + '|' + (ptsEl ? ptsEl.textContent : '');
    if (key === last) return;
    busy = true;
    try {
      var rows = code ? (await rpc('portal_student_mt_leaderboard', { p_token: studentToken, p_subject_code: code }) || []) : [];
      last = key;
      render(rows, ptsEl ? Number(String(ptsEl.textContent).replace(/[^\d.]/g, '')) : 0);
      var pill = document.querySelector('.student-profile-card .profile-points');
      if (pill) pill.classList.add('pb-hidden');
    } catch (e) {
      console.warn('Points board unavailable', e);
    } finally {
      busy = false;
    }
  }
  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(refresh, 250); }
  function boot() {
    new MutationObserver(soon).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'], childList: false });
    var pts = document.getElementById('studentPoints');
    if (pts) new MutationObserver(function () { last = null; soon(); }).observe(pts, { childList: true, characterData: true, subtree: true });
    soon();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
