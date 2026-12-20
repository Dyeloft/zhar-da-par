/* Site content settings. Edit this file through editor.html. */
window.ZDP_CONTENT = window.ZDP_CONTENT || {};
(function () {
  const key = 'zdp_editor_draft_v1';
  let data = window.ZDP_CONTENT || {};
  if (new URLSearchParams(location.search).has('cmsPreview')) {
    try {
      const draft = localStorage.getItem(key);
      if (draft) data = JSON.parse(draft);
    } catch (e) { console.warn('ZDP preview draft could not be read', e); }
  }
  if (!data || !Object.keys(data).length) return;
  const setText = (selector, value) => {
    if (typeof value !== 'string') return;
    document.querySelectorAll(selector).forEach(el => { el.textContent = value; });
  };
  if (data.heroText) setText('#title > p, .slot-hero p, .slot-loader p', data.heroText);
  if (data.phoneDisplay || data.phoneLink) {
    document.querySelectorAll('a[href^="tel:"]').forEach(a => {
      if (data.phoneLink) a.href = 'tel:' + String(data.phoneLink).replace(/[^\d+]/g, '');
      const span = a.querySelector('span');
      if (span && data.phoneDisplay) span.textContent = data.phoneDisplay;
      else if (!span && data.phoneDisplay) a.textContent = data.phoneDisplay;
      if (a.hasAttribute('aria-label')) a.setAttribute('aria-label', 'Позвонить: ' + (data.phoneDisplay || ''));
    });
  }
  const patchBath = (selector, title, description, prices) => {
    const card = document.querySelector(selector);
    if (!card) return;
    if (title) { const h = card.querySelector('.bath-tx .h3'); if (h) h.textContent = title; }
    if (description) { const p = card.querySelector('.bath-tx .body'); if (p) p.textContent = description; }
    if (Array.isArray(prices)) card.querySelectorAll('.rates li b').forEach((el, i) => { if (typeof prices[i] === 'string') el.textContent = prices[i]; });
  };
  patchBath('.bath.b8', data.bath8Title, data.bath8Description, data.bath8Prices);
  patchBath('.bath.b12', data.bath12Title, data.bath12Description, data.bath12Prices);
  if (data.extrasNote) setText('.extras-note', data.extrasNote);

  const setImage = (selector, value) => {
    if (typeof value !== 'string' || !value) return;
    document.querySelectorAll(selector).forEach(el => {
      if (el.tagName === 'IMG') el.src = value;
      else el.style.backgroundImage = 'url("' + value.replace(/"/g, '%22') + '")';
    });
  };
  if (data.images) {
    if (data.images.hero) {
      document.querySelectorAll('#hv').forEach(v => v.setAttribute('poster', data.images.hero));
      setImage('.poster', data.images.hero);
    }
    if (data.images.bath8) setImage('.bath.b8 .ph-in img', data.images.bath8);
    if (data.images.bath12) setImage('.bath.b12 .ph-in img', data.images.bath12);
    if (data.images.chan) setImage('.bath.chan .ph-in img', data.images.chan);
  }
})();