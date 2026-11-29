/* ARMAN APP STORE - language.js : Bengali / English strings */
(function () {
  'use strict';
  const KEY = 'arman.lang';
  const D = {
    en: {
      search_ph: 'Search apps, categories, developers…', search: 'Search',
      nav_home: 'Home', nav_apps: 'Apps', nav_categories: 'Categories', nav_updates: 'Updates', nav_popular: 'Popular', nav_settings: 'Settings',
      f_about: 'About Us', f_contact: 'Contact', f_privacy: 'Privacy Policy', f_terms: 'Terms & Conditions', f_admin: 'Publish Tool',
      hero_h: 'Your premium Android app store', hero_p: 'Safe downloads. Fast updates. Works like an app on your phone.', install_app: 'Install App',
      sec_featured: 'Featured Apps', sec_latest: 'Latest Apps', sec_updated: 'Recently Updated', sec_popular: 'Popular Downloads', sec_cats: 'Categories', view_all: 'View all',
      page_apps: 'All Applications', page_categories: 'Categories', page_search: 'Search Results', page_updates: 'Latest Updates', page_popular: 'Popular Applications',
      all: 'All', sort: 'Sort by', sort_latest: 'Latest update', sort_popular: 'Most popular',
      no_results: 'No apps found. Try another name, category or developer.', load_error: 'Could not load the app list. Check your connection and try again.', retry: 'Retry',
      d_download: 'Download APK', d_desc: 'About this app', d_shots: 'Screenshots', d_info: 'Information', d_new: "What's New", d_related: 'Related Apps', d_none_related: 'No related apps yet.',
      d_notfound: 'App not found.', d_version: 'Version', d_size: 'File size', d_android: 'Android', d_dev: 'Developer', d_released: 'Released', d_updated: 'Updated', d_cat: 'Category', d_downloads: 'Downloads', d_unavail: 'This app is not available for download right now.', d_plus: 'and up',
      dl_h: 'Download', dl_start: 'Start download', dl_steps_h: 'How to install',
      dl_s1: 'Tap "Start download" and save the APK file.', dl_s2: 'Open the file. If asked, allow "Install unknown apps" for Chrome.', dl_s3: 'Tap Install and wait until it finishes.',
      s_h: 'Settings', s_lang: 'Language', s_theme: 'Theme', theme_dark: 'Dark', theme_light: 'Light', theme_system: 'System',
      s_install: 'Install as an app', s_pwa1: 'Open this website in Chrome.', s_pwa2: 'Tap the ⋮ menu, then "Install app" or "Add to Home screen".', s_pwa3: 'Open ARMAN APP STORE from your home screen.',
      s_cache: 'Cache', s_cache_btn: 'Clear cache', s_cache_done: 'Cache cleared. Reload the page.', s_info: 'App information', s_name: 'Name', s_appver: 'Store version', s_installed: 'Install is not available now (already installed or not supported).',
      update_msg: 'A new version is available.', reload: 'Update now',
      about_h: 'About Us', about_1: 'ARMAN APP STORE is a simple, fast Android app store. Every app is listed with its version, size, changelog and a direct download link.', about_2: 'The store runs on GitHub Pages and installs like an app on your phone.',
      contact_h: 'Contact', contact_1: 'Questions, bug reports or app requests? Open an issue on GitHub and we will reply there.', contact_btn: 'Open GitHub Issues',
      privacy_h: 'Privacy Policy', privacy_1: 'No online account is required. Profile name, reviews and download history are stored locally in your browser only; they are not sent to our server.', privacy_2: 'Language, theme, local profile, reviews and download history stay on this device and may be lost if browser data is cleared.', privacy_3: 'APK files are downloaded from GitHub. GitHub may log standard connection data under its own policy.', privacy_4: 'This site shows no ads and uses no tracking cookies.',
      terms_h: 'Terms & Conditions', terms_1: 'Apps are provided "as is", without warranty of any kind.', terms_2: 'Install apps only from sources you trust and keep a backup of important data.', terms_3: 'Each app belongs to its developer. Do not redistribute apps without permission.', terms_4: 'We may update or remove apps and these terms at any time.',
      e404_h: 'Page not found', e404_p: 'This page does not exist or was moved.', go_home: 'Go to Home',
      off_h: 'You are offline', off_p: 'Connect to the internet and try again. Pages you opened before may still work.',
      cat_tools: 'Tools', cat_games: 'Games', cat_social: 'Social', cat_media: 'Media', cat_productivity: 'Productivity', cat_education: 'Education', cat_other: 'Other',
      a_h: 'Publish Tool', a_p: 'This page only prepares text and links. It cannot upload files itself (GitHub Pages is static, and secret tokens must never be placed in website code). You finish publishing on GitHub with the buttons below.',
      a_name: 'App name', a_ver: 'Version (example 1.0.0)', a_size: 'File size (example 12 MB)', a_cat: 'Category', a_dev: 'Developer', a_min: 'Minimum Android (example 5.0)', a_apkurl: 'Existing APK URL (optional, leave empty to upload to this store)',
      a_desc_en: 'Description (English)', a_desc_bn: 'Description (Bengali)', a_log_en: "What's New (English)", a_log_bn: "What's New (Bengali)",
      a_make: 'Prepare publish package', a_need: 'Enter at least the app name and version.',
      a_step: 'Steps', a_s1: '1. Upload the APK (and icon) to a GitHub Release or the repo.', a_s2: '2. Paste the JSON entry into apps.json (replace the old entry when updating).', a_s3: '3. Wait 1–2 minutes and open the website to test.',
      a_file: 'Exact APK filename', a_tag: 'Release tag', a_title: 'Release title', a_notes: 'Release notes', a_url: 'Permanent download URL', a_json: 'apps.json entry', a_iconfile: 'Icon filename to upload',
      a_links: 'Direct GitHub links', a_l_release: 'Create release (prefilled)', a_l_upload: 'Upload files page', a_l_edit: 'Edit apps.json', a_l_repo: 'Repository', a_l_releases: 'Releases', a_l_site: 'Website', copy: 'Copy', copied: 'Copied'
    },
    bn: {
      search_ph: 'অ্যাপ, ক্যাটাগরি বা ডেভেলপার খুঁজুন…', search: 'খুঁজুন',
      nav_home: 'হোম', nav_apps: 'অ্যাপস', nav_categories: 'ক্যাটাগরি', nav_updates: 'আপডেট', nav_popular: 'জনপ্রিয়', nav_settings: 'সেটিংস',
      f_about: 'আমাদের সম্পর্কে', f_contact: 'যোগাযোগ', f_privacy: 'গোপনীয়তা নীতি', f_terms: 'শর্তাবলি', f_admin: 'পাবলিশ টুল',
      hero_h: 'আপনার প্রিমিয়াম অ্যান্ড্রয়েড অ্যাপ স্টোর', hero_p: 'নিরাপদ ডাউনলোড। দ্রুত আপডেট। ফোনে অ্যাপের মতো চলে।', install_app: 'অ্যাপ ইনস্টল করুন',
      sec_featured: 'বিশেষ অ্যাপ', sec_latest: 'নতুন অ্যাপ', sec_updated: 'সম্প্রতি আপডেট', sec_popular: 'জনপ্রিয় ডাউনলোড', sec_cats: 'ক্যাটাগরি', view_all: 'সব দেখুন',
      page_apps: 'সব অ্যাপ্লিকেশন', page_categories: 'ক্যাটাগরি', page_search: 'সার্চ ফলাফল', page_updates: 'সর্বশেষ আপডেট', page_popular: 'জনপ্রিয় অ্যাপ্লিকেশন',
      all: 'সব', sort: 'সাজান', sort_latest: 'সর্বশেষ আপডেট', sort_popular: 'সবচেয়ে জনপ্রিয়',
      no_results: 'কোনো অ্যাপ পাওয়া যায়নি। অন্য নাম, ক্যাটাগরি বা ডেভেলপার দিয়ে চেষ্টা করুন।', load_error: 'অ্যাপের তালিকা লোড হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।', retry: 'আবার চেষ্টা করুন',
      d_download: 'APK ডাউনলোড', d_desc: 'এই অ্যাপ সম্পর্কে', d_shots: 'স্ক্রিনশট', d_info: 'তথ্য', d_new: 'নতুন কী আছে', d_related: 'সম্পর্কিত অ্যাপ', d_none_related: 'এখনও সম্পর্কিত অ্যাপ নেই।',
      d_notfound: 'অ্যাপ পাওয়া যায়নি।', d_version: 'ভার্সন', d_size: 'ফাইল সাইজ', d_android: 'অ্যান্ড্রয়েড', d_dev: 'ডেভেলপার', d_released: 'প্রকাশ', d_updated: 'আপডেট', d_cat: 'ক্যাটাগরি', d_downloads: 'ডাউনলোড', d_unavail: 'এই অ্যাপ এখন ডাউনলোডের জন্য উপলব্ধ নয়।', d_plus: 'বা তার উপরে',
      dl_h: 'ডাউনলোড', dl_start: 'ডাউনলোড শুরু করুন', dl_steps_h: 'কীভাবে ইনস্টল করবেন',
      dl_s1: '"ডাউনলোড শুরু করুন" চাপুন এবং APK ফাইল সেভ করুন।', dl_s2: 'ফাইলটি খুলুন। বললে Chrome-এর জন্য "অজানা অ্যাপ ইনস্টল" অনুমতি দিন।', dl_s3: 'Install চাপুন এবং শেষ হওয়া পর্যন্ত অপেক্ষা করুন।',
      s_h: 'সেটিংস', s_lang: 'ভাষা', s_theme: 'থিম', theme_dark: 'ডার্ক', theme_light: 'লাইট', theme_system: 'সিস্টেম',
      s_install: 'অ্যাপ হিসেবে ইনস্টল', s_pwa1: 'এই ওয়েবসাইট Chrome-এ খুলুন।', s_pwa2: '⋮ মেনু চাপুন, তারপর "Install app" বা "Add to Home screen" চাপুন।', s_pwa3: 'হোম স্ক্রিন থেকে ARMAN APP STORE খুলুন।',
      s_cache: 'ক্যাশ', s_cache_btn: 'ক্যাশ মুছুন', s_cache_done: 'ক্যাশ মোছা হয়েছে। পেজ রিলোড করুন।', s_info: 'অ্যাপ তথ্য', s_name: 'নাম', s_appver: 'স্টোর ভার্সন', s_installed: 'এখন ইনস্টল করা যাচ্ছে না (আগেই ইনস্টল করা আছে বা ব্রাউজার সাপোর্ট করে না)।',
      update_msg: 'নতুন ভার্সন পাওয়া গেছে।', reload: 'এখনই আপডেট',
      about_h: 'আমাদের সম্পর্কে', about_1: 'ARMAN APP STORE একটি সহজ ও দ্রুত অ্যান্ড্রয়েড অ্যাপ স্টোর। প্রতিটি অ্যাপের ভার্সন, সাইজ, চেঞ্জলগ ও সরাসরি ডাউনলোড লিংক দেওয়া থাকে।', about_2: 'স্টোরটি GitHub Pages-এ চলে এবং ফোনে অ্যাপের মতো ইনস্টল করা যায়।',
      contact_h: 'যোগাযোগ', contact_1: 'প্রশ্ন, বাগ রিপোর্ট বা অ্যাপের অনুরোধ থাকলে GitHub-এ একটি Issue খুলুন, আমরা সেখানে উত্তর দেব।', contact_btn: 'GitHub Issues খুলুন',
      privacy_h: 'গোপনীয়তা নীতি', privacy_1: 'অনলাইন অ্যাকাউন্ট লাগে না। প্রোফাইল নাম, মতামত ও ডাউনলোড ইতিহাস শুধু আপনার ব্রাউজারে স্থানীয়ভাবে থাকে; আমাদের সার্ভারে পাঠানো হয় না।', privacy_2: 'ভাষা, থিম, স্থানীয় প্রোফাইল, মতামত ও ডাউনলোড ইতিহাস এই ডিভাইসেই থাকে; ব্রাউজারের ডেটা মুছলে এগুলো হারিয়ে যেতে পারে।', privacy_3: 'APK ফাইল GitHub থেকে ডাউনলোড হয়। GitHub নিজের নীতি অনুযায়ী সাধারণ সংযোগ তথ্য রাখতে পারে।', privacy_4: 'এই সাইটে কোনো বিজ্ঞাপন বা ট্র্যাকিং কুকি নেই।',
      terms_h: 'শর্তাবলি', terms_1: 'অ্যাপগুলো "যেমন আছে" অবস্থায় দেওয়া হয়, কোনো ধরনের নিশ্চয়তা ছাড়াই।', terms_2: 'শুধু বিশ্বস্ত উৎস থেকে অ্যাপ ইনস্টল করুন এবং গুরুত্বপূর্ণ ডেটার ব্যাকআপ রাখুন।', terms_3: 'প্রতিটি অ্যাপ তার ডেভেলপারের। অনুমতি ছাড়া অ্যাপ পুনরায় বিতরণ করবেন না।', terms_4: 'আমরা যেকোনো সময় অ্যাপ বা এই শর্ত পরিবর্তন বা মুছে ফেলতে পারি।',
      e404_h: 'পেজ পাওয়া যায়নি', e404_p: 'এই পেজটি নেই অথবা সরিয়ে নেওয়া হয়েছে।', go_home: 'হোমে যান',
      off_h: 'আপনি অফলাইনে আছেন', off_p: 'ইন্টারনেট চালু করে আবার চেষ্টা করুন। আগে খোলা পেজ হয়তো এখনও কাজ করবে।',
      cat_tools: 'টুলস', cat_games: 'গেমস', cat_social: 'সোশ্যাল', cat_media: 'মিডিয়া', cat_productivity: 'প্রোডাক্টিভিটি', cat_education: 'শিক্ষা', cat_other: 'অন্যান্য',
      a_h: 'পাবলিশ টুল', a_p: 'এই পেজ শুধু লেখা ও লিংক তৈরি করে দেয়। নিজে ফাইল আপলোড করতে পারে না (GitHub Pages স্ট্যাটিক, আর গোপন টোকেন কখনও ওয়েবসাইট কোডে রাখা উচিত নয়)। নিচের বাটন দিয়ে GitHub-এ পাবলিশ শেষ করুন।',
      a_name: 'অ্যাপের নাম', a_ver: 'ভার্সন (যেমন 1.0.0)', a_size: 'ফাইল সাইজ (যেমন 12 MB)', a_cat: 'ক্যাটাগরি', a_dev: 'ডেভেলপার', a_min: 'ন্যূনতম অ্যান্ড্রয়েড (যেমন 5.0)', a_apkurl: 'আগের APK URL (ঐচ্ছিক, এই স্টোরে আপলোড করলে খালি রাখুন)',
      a_desc_en: 'বিবরণ (ইংরেজি)', a_desc_bn: 'বিবরণ (বাংলা)', a_log_en: 'নতুন কী আছে (ইংরেজি)', a_log_bn: 'নতুন কী আছে (বাংলা)',
      a_make: 'পাবলিশ প্যাকেজ তৈরি করুন', a_need: 'অন্তত অ্যাপের নাম ও ভার্সন লিখুন।',
      a_step: 'ধাপ', a_s1: '১. APK (এবং আইকন) GitHub Release বা রিপোজিটরিতে আপলোড করুন।', a_s2: '২. JSON এন্ট্রি apps.json-এ বসান (আপডেটের সময় পুরোনো এন্ট্রি বদলান)।', a_s3: '৩. ১–২ মিনিট পর ওয়েবসাইট খুলে টেস্ট করুন।',
      a_file: 'APK ফাইলের সঠিক নাম', a_tag: 'রিলিজ ট্যাগ', a_title: 'রিলিজ টাইটেল', a_notes: 'রিলিজ নোট', a_url: 'স্থায়ী ডাউনলোড URL', a_json: 'apps.json এন্ট্রি', a_iconfile: 'আইকন ফাইলের নাম (আপলোডের জন্য)',
      a_links: 'সরাসরি GitHub লিংক', a_l_release: 'রিলিজ তৈরি (আগে থেকে ভরা)', a_l_upload: 'ফাইল আপলোড পেজ', a_l_edit: 'apps.json এডিট', a_l_repo: 'রিপোজিটরি', a_l_releases: 'রিলিজ', a_l_site: 'ওয়েবসাইট', copy: 'কপি', copied: 'কপি হয়েছে'
    }
  };
  const store = {
    get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  let lang = store.get(KEY, 'bn');
  if (!D[lang]) lang = 'bn';
  function t(k) { return (D[lang] && D[lang][k]) || D.en[k] || k; }
  function pick(o) { if (!o) return ''; if (typeof o === 'string') return o; return o[lang] || o.en || ''; }
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  }
  function set(l) { if (!D[l]) return; lang = l; store.set(KEY, l); apply(); document.dispatchEvent(new Event('langchange')); }
  window.I18N = { t, pick, set, apply, store, get lang() { return lang; }, dict: D };
  document.addEventListener('DOMContentLoaded', apply);
})();
