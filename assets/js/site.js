'use strict';

function loadMarkdownSupport() {
  if (window.MDContent) return Promise.resolve(window.MDContent);
  if (!window.__mdContentLoading) {
    window.__mdContentLoading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/js/markdown.js';
      script.dataset.markdownLoader = 'true';
      script.onload = () => window.MDContent ? resolve(window.MDContent) : reject(new Error('Markdown support did not initialize.'));
      script.onerror = () => reject(new Error('Unable to load assets/js/markdown.js.'));
      document.head.appendChild(script);
    });
  }
  return window.__mdContentLoading;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

document.addEventListener('DOMContentLoaded', async () => {
  const mobileNav = window.matchMedia('(max-width: 980px)');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');

  function closeMenu() {
    if (!menuButton || !nav) return;
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const opened = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(opened));
      menuButton.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a') && mobileNav.matches) closeMenu();
    });
    mobileNav.addEventListener?.('change', closeMenu);
  }

  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  // Lab index filters on the About page.
  const labSearch = document.querySelector('[data-lab-search]');
  const labList = document.querySelector('[data-lab-list]');
  if (labList) {
    const labRows = Array.from(labList.querySelectorAll('.lab-row'));
    const labButtons = Array.from(document.querySelectorAll('[data-lab-filter]'));
    const labEmpty = document.querySelector('[data-lab-empty]');
    let activeLabFilter = 'all';
    const updateLabs = () => {
      const query = (labSearch?.value || '').trim().toLowerCase();
      let count = 0;
      labRows.forEach((row) => {
        const tags = (row.dataset.labTags || '').split(/\s+/);
        const haystack = `${row.dataset.labSearch || ''} ${row.textContent}`.toLowerCase();
        const visible = (activeLabFilter === 'all' || tags.includes(activeLabFilter)) && (!query || haystack.includes(query));
        row.hidden = !visible;
        if (visible) count += 1;
      });
      labEmpty?.classList.toggle('visible', count === 0);
    };
    labSearch?.addEventListener('input', updateLabs);
    labButtons.forEach((button) => button.addEventListener('click', () => {
      activeLabFilter = button.dataset.labFilter || 'all';
      labButtons.forEach((candidate) => candidate.setAttribute('aria-pressed', String(candidate === button)));
      updateLabs();
    }));
    updateLabs();
  }

  const searchInput = document.querySelector('[data-search-input]');
  const searchList = document.querySelector('[data-search-list]');
  const emptyState = document.querySelector('[data-empty]');
  if (!searchInput || !searchList) return;

  // The writeup listing is generated from Markdown; writeups.html remains a layout shell.
  if (document.body.dataset.page === 'writeups') {
    searchList.replaceChildren();
    try {
      const markdown = await loadMarkdownSupport();
      const manifestResponse = await fetch('content/writeups/index.json', { cache: 'no-cache' });
      if (!manifestResponse.ok) throw new Error(`Writeup index request failed: ${manifestResponse.status}`);
      const manifest = await manifestResponse.json();
      const files = Array.isArray(manifest.articles) ? manifest.articles : [];
      const documents = await Promise.all(files.map(async (entry) => {
        const file = typeof entry === 'string' ? entry : entry.file;
        if (!file) throw new Error('A writeup manifest entry is missing its file name.');
        const documentData = await markdown.fetchMarkdown(`content/writeups/${file}`);
        return { ...documentData, file, manifestId: typeof entry === 'object' ? entry.id : undefined };
      }));
      documents.sort((a, b) => Number(a.meta.order || 0) - Number(b.meta.order || 0));

      const tagLabels = { web: 'WEB SECURITY', windows: 'WINDOWS', 'active-directory': 'ACTIVE DIRECTORY' };
      documents.forEach(({ meta, body, file, manifestId }, index) => {
        const tags = Array.isArray(meta.tags) ? meta.tags : [];
        const articleId = String(meta.id || manifestId || file.replace(/\.md$/i, ''));
        const node = document.createElement('a');
        node.className = 'entry-link';
        node.href = `writeup.html?id=${encodeURIComponent(articleId)}`;
        node.dataset.tags = tags.join(' ');
        node.dataset.searchText = `${meta.title || ''} ${meta.summary || ''} ${meta.category || ''} ${tags.join(' ')} ${markdown.plainText(body)}`.toLowerCase();
        const label = tagLabels[tags[0]] || String(meta.category || 'WRITEUP').toUpperCase();
        node.innerHTML = `
          <span class="entry-index">${String(index + 1).padStart(2, '0')}—</span>
          <div>
            <h3>${escapeHTML(meta.title || 'Untitled writeup')}</h3>
            <p>${escapeHTML(meta.summary || '')}</p>
            <div class="entry-meta"><span class="tag">${escapeHTML(label)}</span></div>
          </div>
          <span class="entry-action">READ ↗</span>`;
        searchList.appendChild(node);
      });

      const count = document.querySelector('.section-heading span');
      if (count) count.textContent = `${String(documents.length).padStart(2, '0')} ARTICLES`;
    } catch (error) {
      console.error('Writeup content could not be loaded.', error);
      if (emptyState) {
        emptyState.textContent = 'Writeups could not be loaded. Open this site through a local web server.';
        emptyState.classList.add('visible');
      }
    }
  }

  const items = Array.from(searchList.querySelectorAll('.entry, .entry-link'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-button[data-filter]'));
  let activeFilter = 'all';

  function updateList() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;
    items.forEach((item) => {
      const tags = (item.dataset.tags || '').split(/\s+/);
      const text = `${item.dataset.searchText || ''} ${item.textContent}`.toLowerCase();
      const visible = (activeFilter === 'all' || tags.includes(activeFilter)) && (!query || text.includes(query));
      item.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    emptyState?.classList.toggle('visible', visibleCount === 0);
  }
  searchInput.addEventListener('input', updateList);
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filterButtons.forEach((candidate) => candidate.setAttribute('aria-pressed', String(candidate === button)));
    updateList();
  }));
  updateList();
});
