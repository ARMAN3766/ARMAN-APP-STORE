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
    const page = document.body.dataset.page;
    const isList = ['apps', 'categories', 'search', 'updates', 'popular', 'games'].includes(page);
    if (isList) { const init = new URLSearchParams(location.search).get('q') || ''; q.value = init; A.state.q = init; }
    if (form && isList) form.addEventListener('submit', e => e.preventDefault());
    const close = () => { if (live) { live.hidden = true; live.innerHTML = ''; } };
    const explore = document.getElementById('search-explore');
    const cats = document.getElementById('search-categories');
    const renderExplore = () => {
      if (!cats) return;
      const names = Array.from(new Set(A.apps.map(a => a.category).filter(Boolean)));
      const defaults = ['Games','Apps','Tools','Education','Entertainment','Productivity','Social'];
      const all = Array.from(new Set(defaults.concat(names)));
      cats.innerHTML = all.map((name,i) => '<a class="search-category" href="'+(name === 'Games' ? 'games.html' : 'categories.html?cat='+encodeURIComponent(name))+'"><span class="search-category-icon">'+({Games:'🎮',Apps:'▦',Tools:'🛠',Education:'📚',Entertainment:'▶',Productivity:'✓',Social:'💬'}[name] || '◈')+'</span><span>'+name+'</span><span class="search-category-arrow">›</span></a>').join('');
    };
    const updateExplore = () => { if (explore) explore.hidden = !!q.value.trim(); };
    const updateLive = () => {
      if (!live || isList) return;
      const v = q.value.trim();
      if (!v) return close();
      const res = A.search(A.apps, v).slice(0, 6);
      live.hidden = false;
      live.innerHTML = res.length
        ? res.map(a => '<a href="app-details.html?id=' + encodeURIComponent(a.id) + '"><img src="' + A.esc(a.icon) + '" alt="" width="32" height="32"><span>' + A.esc(a.name) + '<small>' + A.esc(A.catName(a.category)) + '</small></span></a>').join('')
        : '<p class="muted">' + I18N.t('no_results') + '</p>';
    };
    q.addEventListener('input', () => {
      if (isList) {
        A.state.q = q.value; A.rerender && A.rerender(); updateExplore();
        try { const u = new URL(location.href); if (q.value) u.searchParams.set('q', q.value); else u.searchParams.delete('q'); history.replaceState(null, '', u); } catch (e) {}
      } else updateLive();
    });
    document.addEventListener('click', e => { if (!e.target.closest('.searchbox')) close(); });
    q.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    if (cats) renderExplore();
    document.addEventListener('appsloaded', renderExplore);
    if (page === 'search') {
      updateExplore();
      if (new URLSearchParams(location.search).has('focus')) {
        setTimeout(() => { q.focus(); try { q.click(); } catch(e) {} }, 180);
      }
    }
    const voiceButtons = document.querySelectorAll('[data-voice-search]');
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    voiceButtons.forEach(btn => {
      if (!Speech) { btn.hidden = true; return; }
      btn.addEventListener('click', () => {
        const recognition = new Speech();
        recognition.lang = 'bn-BD'; recognition.interimResults = false; recognition.maxAlternatives = 1;
        const status = document.getElementById('voice-status');
        if (status) { status.hidden = false; status.textContent = 'শুনছি… এখন অ্যাপ বা গেমের নাম বলুন।'; }
        btn.classList.add('listening');
        recognition.onresult = event => {
          const spoken = event.results && event.results[0] && event.results[0][0] ? event.results[0][0].transcript : '';
          if (spoken) { q.value = spoken; q.dispatchEvent(new Event('input', {bubbles:true})); if (page !== 'search') location.href = 'search.html?q='+encodeURIComponent(spoken); }
        };
        recognition.onerror = () => { if (status) status.textContent = 'ভয়েস সার্চ চালু করা যায়নি। মাইক্রোফোনের অনুমতি দিন অথবা লিখে সার্চ করুন।'; };
        recognition.onend = () => btn.classList.remove('listening');
        try { recognition.start(); } catch(e) { btn.classList.remove('listening'); if (status) status.textContent = 'ভয়েস সার্চ এই ব্রাউজারে চালু করা যাচ্ছে না।'; }
      });
    });
  });
})();
