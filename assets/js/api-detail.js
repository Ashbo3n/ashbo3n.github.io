'use strict';

(function () {
  function showToast(message) {
    const toast = document.querySelector('.toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1900);
  }

  function readCode(block) {
    return Array.from(block.querySelectorAll('.line-src')).map((line) => line.textContent).join('\n');
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement('textarea');
        field.value = text;
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Copy failed');
      }
      showToast('COPIED SUCCESSFULLY');
    } catch {
      showToast('COPY FAILED — CHECK BROWSER PERMISSIONS');
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const id = new URLSearchParams(location.search).get('id');
    const content = document.getElementById('api-content');
    if (!content || !window.loadApiReference) return;

    try {
      const records = await window.loadApiReference();
      const api = records.find((entry) => entry.id === id || entry.name === id);
      if (!api) {
        document.getElementById('api-title').textContent = 'API NOT FOUND';
        document.getElementById('api-description').textContent = 'This API is not in the local reference yet.';
        content.innerHTML = '<p>Return to the <a href="api-search.html">API index</a> and select another entry.</p>';
        return;
      }

      document.title = `${api.name} | ASHBO3N`;
      document.getElementById('api-title').innerHTML = `${String(api.name).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}<span class="accent">.</span>`;
      document.getElementById('api-description').textContent = api.description || '';
      document.getElementById('api-category-label').textContent = `WINDOWS API / ${String(api.category || '').toUpperCase()}`;
      content.innerHTML = window.MDContent.renderMarkdown(api.markdown);

      content.addEventListener('click', (event) => {
        const button = event.target.closest('[data-copy-code]');
        if (!button) return;
        const block = button.closest('.code-block');
        if (block) copyText(readCode(block));
      });
    } catch (error) {
      console.error('API reference could not be loaded.', error);
      document.getElementById('api-title').textContent = 'REFERENCE UNAVAILABLE';
      document.getElementById('api-description').textContent = 'The API reference could not be loaded.';
      content.innerHTML = '<p>Open this site through a web server and try again.</p>';
    }
  });
})();
