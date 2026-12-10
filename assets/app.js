/* mmuthanna.com: القائمة ونموذج الشركات إلى واتساب */
(function () {
  'use strict';
  var d = document, btn = d.querySelector('.menu-btn'), nav = d.querySelector('.mnav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); d.body.classList.toggle('menu-open', open);
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) btn.click(); });
  }


  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(n) { return n >= 1e6 ? Math.floor(n / 1e6) + 'M' : n >= 1e3 ? Math.floor(n / 1e3) + 'K' : String(Math.floor(n)); }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; var el = en.target; io.unobserve(el);
        if (el.classList.contains('count')) {
          var to = +el.getAttribute('data-to'), pl = el.getAttribute('data-plus') || '', t0 = null;
          (function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1400); el.textContent = pl + fmt(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); else el.textContent = pl + fmt(to); })(performance.now());
        } else el.classList.add('in');
      });
    }, { threshold: 0.3 });
    d.querySelectorAll('.count').forEach(function (el) { io.observe(el); });
    d.querySelectorAll('.sec .sec-head, .cases, .aigrid, .doors, .flow, .svlist').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
  var fb = d.querySelectorAll('.filters button');
  fb.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f');
      fb.forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      d.querySelectorAll('.sv').forEach(function (c) { var door = c.getAttribute('data-door'); c.hidden = !(f === 'all' || door === 'a' || door === f); });
    });
  });
  var form = d.getElementById('request');
  if (!form) return;
  var cfg = JSON.parse(form.getAttribute('data-cfg')), lines = d.getElementById('sum-lines'), hint = d.getElementById('sum-hint'), send = d.getElementById('sum-send');
  function v(n) { var el = form.elements[n]; return el ? String(el.value || '').trim() : ''; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function update() {
    var picked = form.querySelector('[name=service]:checked');
    var service = picked ? picked.nextElementSibling.textContent.trim() : '';
    if (!service) { lines.innerHTML = ''; hint.hidden = false; send.setAttribute('aria-disabled', 'true'); send.removeAttribute('href'); return; }
    hint.hidden = true;
    var rows = [[cfg.service, service]];
    if (v('name')) rows.push([cfg.name, v('name')]);
    if (v('budget')) rows.push([cfg.budget, v('budget')]);
    if (v('notes')) rows.push([cfg.notes, v('notes')]);
    lines.innerHTML = rows.map(function (r) { return '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('');
    var msg = cfg.intro + ' ' + service + (rows.length > 1 ? '\n' + rows.slice(1).map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') : '');
    send.href = 'https://wa.me/' + cfg.wa + '?text=' + encodeURIComponent(msg); send.removeAttribute('aria-disabled');
  }
  form.addEventListener('input', update); form.addEventListener('change', update); update();
})();
