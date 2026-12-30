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

  function copyCode(block) {
    const lines = Array.from(block.querySelectorAll('.line-src'));
    return lines.map((line) => line.textContent).join('\n');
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
      showToast('COPY FAILED — SELECT THE CODE MANUALLY');
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const id = new URLSearchParams(location.search).get('id');
    const content = document.getElementById('maldev-content');
    if (!id || !content || !window.MDContent) return;

    try {
      const { meta, body } = await window.MDContent.fetchMarkdown(`content/maldev/${encodeURIComponent(id)}.md`);
      document.title = `${meta.title || 'Maldev Article'} | ASHBO3N`;
      document.getElementById('maldev-title').innerHTML = `${meta.title ? meta.title.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])) : 'MALDEV ARTICLE'}<span class="accent">.</span>`;
      document.getElementById('maldev-summary').textContent = meta.summary || '';
      document.getElementById('maldev-category').textContent = meta.category || 'WINDOWS / IMPLEMENTATION';
      document.getElementById('maldev-meta').innerHTML = `<span>${String(meta.readTime || '').replace(/[&<>"']/g, '')}</span><span>WINDOWS / USER MODE</span>`;

      const headings = Array.from(body.matchAll(/^##\s+(.+)$/gm)).map((match) => match[1].trim());
      document.getElementById('maldev-toc').innerHTML = headings.map((heading) => {
        const id = window.MDContent.slugify(heading);
        const safeTitle = heading.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        return `<a href="#${id}">${safeTitle}</a>`;
      }).join('');
      content.innerHTML = window.MDContent.renderMarkdown(body);
      content.addEventListener('click', (event) => {
        const button = event.target.closest('[data-copy-code]');
        if (!button) return;
        const block = button.closest('.code-block');
        if (block) copyText(copyCode(block));
      });
    } catch (error) {
      console.error('Maldev article could not be loaded.', error);
      document.getElementById('maldev-title').textContent = 'ARTICLE NOT FOUND';
      content.innerHTML = '<p>This article could not be loaded. Return to the <a href="maldev.html">Maldev index</a>.</p>';
    }
  });
})();
