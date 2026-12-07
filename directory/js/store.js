'use strict';

const ParishStore = (() => {
  const key = 'olg-stpatrick:directory:v2';
  const legacyKeys = ['olg-directory-staff-demo-v1'];

  function read() {
    // Discard the earlier prototype's fixtures and any changes made to them.
    legacyKeys.forEach(legacy => localStorage.removeItem(legacy));
    const saved = localStorage.getItem(key);
    if (saved === null) return [];
    const records = JSON.parse(saved);
    if (!Array.isArray(records)) throw new Error('Invalid directory data');
    return records;
  }

  async function update(change) {
    const save = () => {
      const records = change ? change(read()) : [];
      localStorage.setItem(key, JSON.stringify(records));
      return records;
    };
    // Serialize writes from multiple tabs where Web Locks are available.
    return navigator.locks ? navigator.locks.request(key, save) : save();
  }

  function subscribe(refresh) {
    window.addEventListener('storage', event => {
      if (event.storageArea === localStorage && (event.key === key || event.key === null)) refresh();
    });
    window.addEventListener('pageshow', refresh);
  }

  function registrationLink() {
    return document.documentElement.lang === 'es' ? 'index.html?lang=es' : 'index.html?lang=en';
  }

  function linkLanguage() {
    document.querySelectorAll('[data-registration]').forEach(link => { link.href = registrationLink(); });
    document.querySelectorAll('[data-directory-page]').forEach(link => {
      link.href = link.dataset.directoryPage + '?lang=' + document.documentElement.lang;
    });
  }

  function language() {
    return new URLSearchParams(location.search).get('lang') === 'es' ? 'es' : 'en';
  }

  return { read, update, subscribe, language, linkLanguage };
})();
