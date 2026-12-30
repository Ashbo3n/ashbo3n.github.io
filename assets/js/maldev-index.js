'use strict';

(function () {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));

  function activateSearch(entries) {
    const input = document.querySelector('[data-md-search-input]');
    const list = document.querySelector('[data-search-list]');
    const empty = document.querySelector('[data-empty]');
    const buttons = Array.from(document.querySelectorAll('.filter-button[data-filter]'));
    let activeFilter = 'all';

    const update = () => {
      const query = (input?.value || '').trim().toLowerCase();
      let visibleCount = 0;
      entries.forEach(({ node, meta, searchText }) => {
        const tags = Array.isArray(meta.tags) ? meta.tags : [];
        const visible = (activeFilter === 'all' || tags.includes(activeFilter)) &&
          (!query || searchText.includes(query));
        node.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      empty?.classList.toggle('visible', visibleCount === 0);
    };

    input?.addEventListener('input', update);
    buttons.forEach((button) => button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';
      buttons.forEach((candidate) => candidate.setAttribute('aria-pressed', String(candidate === button)));
      update();
    }));
    update();
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const list = document.querySelector('[data-search-list]');
    if (!list || !window.MDContent) return;
    try {
      const manifestResponse = await fetch('content/maldev/index.json', { cache: 'no-cache' });
      if (!manifestResponse.ok) throw new Error(`Index request failed: ${manifestResponse.status}`);
      const manifest = await manifestResponse.json();
      const documents = await Promise.all((manifest.articles || []).map(async (file) => {
        const result = await window.MDContent.fetchMarkdown(`content/maldev/${file}`);
        return { ...result, file };
      }));

      const entries = documents.map(({ meta, body, file }, index) => {
        const tags = Array.isArray(meta.tags) ? meta.tags : [];
        const href = `maldev-note.html?id=${encodeURIComponent(meta.id || file.replace(/\.md$/i, ''))}`;
        const node = document.createElement('a');
        node.className = 'entry-link';
        node.href = href;
        node.dataset.tags = tags.join(' ');
        node.innerHTML = `
          <span class="entry-index">${String(index + 1).padStart(2, '0')}—</span>
          <div>
            <h3>${escapeHtml(meta.title || 'Untitled article')}</h3>
            <p>${escapeHtml(meta.summary || '')}</p>
            <div class="entry-meta"><span class="tag">${escapeHtml((tags[0] || 'NOTE').replace(/-/g, ' ').toUpperCase())}</span><span>${escapeHtml(meta.category || 'DEVELOPMENT NOTE')}</span></div>
          </div>
          <span class="entry-action">READ ARTICLE ↗</span>`;
        list.appendChild(node);
        return {
          node, meta,
          searchText: `${meta.title || ''} ${meta.summary || ''} ${meta.category || ''} ${tags.join(' ')} ${window.MDContent.plainText(body)}`.toLowerCase()
        };
      });

      const count = document.querySelector('.section-heading span');
      if (count) count.textContent = `${String(entries.length).padStart(2, '0')} ENTRIES`;
      activateSearch(entries);
    } catch (error) {
      console.error('Maldev content could not be loaded.', error);
      const empty = document.querySelector('[data-empty]');
      if (empty) {
        empty.textContent = 'Maldev content could not be loaded. Open this site through a web server.';
        empty.classList.add('visible');
      }
    }
  });
})();
