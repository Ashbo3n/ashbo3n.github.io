'use strict';

(function () {
  let apiLoadPromise;

  window.loadApiReference = function loadApiReference() {
    if (apiLoadPromise) return apiLoadPromise;
    apiLoadPromise = (async () => {
      const response = await fetch('content/apis/index.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`API index request failed: ${response.status}`);
      const manifest = await response.json();
      const records = await Promise.all((manifest.apis || []).map(async (file) => {
        const result = await window.MDContent.fetchMarkdown(`content/apis/${file}`);
        const meta = result.meta || {};
        return {
          ...meta,
          id: meta.id || String(meta.name || file.replace(/\.md$/i, '')),
          name: meta.name || meta.id || file.replace(/\.md$/i, ''),
          markdown: result.body,
          searchText: `${meta.name || ''} ${meta.category || ''} ${meta.description || ''} ${window.MDContent.plainText(result.body)}`.toLowerCase()
        };
      }));
      return records;
    })();
    return apiLoadPromise;
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function renderApiResults(records) {
    const list = document.getElementById('api-list');
    const input = document.getElementById('api-search-input');
    const category = document.getElementById('api-category');
    const count = document.getElementById('api-count');
    const empty = document.getElementById('api-empty');
    if (!list || !input || !category || !count || !empty) return;

    const query = input.value.trim().toLowerCase();
    const selectedCategory = category.value;
    const results = records.filter((api) => {
      const matchesCategory = selectedCategory === 'all' || api.category === selectedCategory;
      return matchesCategory && (!query || api.searchText.includes(query));
    });

    count.textContent = `${String(results.length).padStart(2, '0')} / ${records.length} FUNCTIONS`;
    empty.classList.toggle('visible', results.length === 0);
    list.innerHTML = results.map((api) => `
      <a class="api-item api-summary" href="api.html?id=${encodeURIComponent(api.id)}">
        <span class="api-name">${escapeHtml(api.name)}</span>
        <span class="api-description">${escapeHtml(api.description || '')}</span>
        <span class="api-category">${escapeHtml(String(api.category || '').toUpperCase())} &nbsp; ↗</span>
      </a>`).join('');
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const input = document.getElementById('api-search-input');
    const category = document.getElementById('api-category');
    if (!input || !category) return;
    try {
      const records = await window.loadApiReference();
      input.addEventListener('input', () => renderApiResults(records));
      category.addEventListener('change', () => renderApiResults(records));
      renderApiResults(records);
    } catch (error) {
      console.error('API reference could not be loaded.', error);
      const count = document.getElementById('api-count');
      const empty = document.getElementById('api-empty');
      if (count) count.textContent = 'REFERENCE UNAVAILABLE';
      if (empty) {
        empty.textContent = 'API content could not be loaded. Open this site through a web server.';
        empty.classList.add('visible');
      }
    }
  });
})();
