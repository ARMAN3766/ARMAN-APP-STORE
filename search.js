/* ARMAN APP STORE - search.js : live search by name, category, developer */
(function () {
  'use strict';
  const A = window.ARMAN;
  const norm = s => String(s || '').toLowerCase();
  A.search = function (list, q) {
    const words = norm(q).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return list;
    return list.filter(a => {
      const hay = norm([a.name, a.id, a.category, A.catName ? A.catName(a.category) : '', a.developer].join(' '));
      return words.every(w => hay.includes(w));
    });
  };
  document.addEventListener('DOMContentLoaded', () => {
    const q = document.getElementById('q'), live = document.getElementById('live'), form = q && q.closest('form');
    if (!q) return;
    const isList = ['apps', 'categories', 'search', 'updates', 'popular'].includes(document.body.dataset.page);
    if (isList) { const init = new URLSearchParams(location.search).get('q') || ''; q.value = init; A.state.q = init; }
    if (form && isList) form.addEventListener('submit', e => e.preventDefault());
    const close = () => { live.hidden = true; live.innerHTML = ''; };
    q.addEventListener('input', () => {
      if (isList) {
        A.state.q = q.value; A.rerender && A.rerender();
        try { const u = new URL(location.href); if (q.value) u.searchParams.set('q', q.value); else u.searchParams.delete('q'); history.replaceState(null, '', u); } catch (e) { /* ignore */ }
        return;
      }
      const v = q.value.trim();
      if (!v) return close();
      const res = A.search(A.apps, v).slice(0, 6);
      live.hidden = false;
      live.innerHTML = res.length
        ? res.map(a => '<a href="app-details.html?id=' + encodeURIComponent(a.id) + '"><img src="' + A.esc(a.icon) + '" alt="" width="32" height="32"><span>' + A.esc(a.name) + '<small>' + A.esc(A.catName(a.category)) + '</small></span></a>').join('')
        : '<p class="muted">' + I18N.t('no_results') + '</p>';
    });
    document.addEventListener('click', e => { if (!e.target.closest('.searchbox')) close(); });
    q.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  });
})();
