/* ARMAN APP STORE - admin.js : prepares GitHub publishing package (no secrets, no uploads) */
(function () {
  'use strict';
  const R = 'https://github.com/ARMAN3766/ARMAN-APP-STORE', SITE = 'https://arman3766.github.io/ARMAN-APP-STORE/';
  const $ = s => document.querySelector(s), T = k => I18N.t(k), E = encodeURIComponent;
  const slug = s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const v = id => ($('#' + id).value || '').trim();
  function block(label, text) { return '<div class="blk"><div class="bh"><b>' + label + '</b><button type="button" class="btn sm" data-copy>' + T('copy') + '</button></div><pre>' + esc(text) + '</pre></div>'; }
  function gen() {
    const name = v('f_name'), ver = v('f_ver');
    const out = $('#out');
    if (!name || !ver) { out.innerHTML = '<p class="note">' + T('a_need') + '</p>'; return; }
    const id = slug(name) || 'app', tag = id + '-v' + ver, file = id + '-v' + ver + '.apk';
    const own = v('f_apkurl');
    const url = own || (R + '/releases/download/' + tag + '/' + file);
    const today = new Date().toISOString().slice(0, 10);
    const icon = id + '-icon.png';
    const title = name + ' ' + ver;
    const notes = "What's New in " + ver + '\n' + (v('f_log_en') || '- Improvements and bug fixes');
    const entry = {
      id, name, icon, description: { en: v('f_desc_en'), bn: v('f_desc_bn') }, version: ver, size: v('f_size') || 'N/A', category: v('f_cat') || 'Tools',
      developer: v('f_dev') || 'ARMAN', releaseDate: today, updateDate: today, screenshots: [id + '-shot1.png'], minAndroid: v('f_min') || '5.0', apk: url,
      changelog: { en: v('f_log_en'), bn: v('f_log_bn') }, available: true, downloads: 0, featured: false
    };
    const rel = R + '/releases/new?tag=' + E(tag) + '&title=' + E(title) + '&body=' + E(notes);
    const L = (h, t) => '<a class="btn sm" href="' + h + '" target="_blank" rel="noopener noreferrer">' + t + '</a>';
    out.innerHTML =
      (own ? '' : block(T('a_file'), file) + block(T('a_tag'), tag)) + block(T('a_iconfile'), icon) + block(T('a_title'), title) + block(T('a_notes'), notes) +
      block(T('a_url'), url) + block(T('a_json'), JSON.stringify(entry, null, 2)) +
      '<h2>' + T('a_links') + '</h2><div class="btnrow">' + (own ? '' : L(rel, T('a_l_release'))) + L(R + '/upload/main', T('a_l_upload')) + L(R + '/edit/main/apps.json', T('a_l_edit')) +
      L(R, T('a_l_repo')) + L(R + '/releases', T('a_l_releases')) + L(SITE, T('a_l_site')) + '</div>' +
      '<h2>' + T('a_step') + '</h2><ol class="steps"><li>' + T('a_s1') + '</li><li>' + T('a_s2') + '</li><li>' + T('a_s3') + '</li></ol>';
  }
  document.addEventListener('DOMContentLoaded', () => {
    $('#make').addEventListener('click', gen);
    document.addEventListener('langchange', () => { if ($('#out').innerHTML) gen(); });
    $('#out').addEventListener('click', async e => {
      const b = e.target.closest('[data-copy]'); if (!b) return;
      const txt = b.closest('.blk').querySelector('pre').textContent;
      try { await navigator.clipboard.writeText(txt); } catch (x) { const r = document.createRange(); r.selectNodeContents(b.closest('.blk').querySelector('pre')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); }
      b.textContent = T('copied'); setTimeout(() => { b.textContent = T('copy'); }, 1500);
    });
  });
})();
