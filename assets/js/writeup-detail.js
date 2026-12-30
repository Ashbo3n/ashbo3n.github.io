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

function showToast(message) {
  const toast = document.querySelector('.toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1900);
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
      const success = document.execCommand('copy');
      field.remove();
      if (!success) throw new Error('Clipboard unavailable');
    }
    showToast('COPIED SUCCESSFULLY');
  } catch {
    showToast('COPY FAILED — SELECT THE CODE MANUALLY');
  }
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

document.addEventListener('DOMContentLoaded', async () => {
  const titleNode = document.getElementById('writeup-title');
  const summaryNode = document.getElementById('writeup-summary');
  const categoryNode = document.getElementById('writeup-category');
  const metaNode = document.getElementById('writeup-meta');
  const tocNode = document.getElementById('writeup-toc');
  const contentNode = document.getElementById('writeup-content');
  if (!titleNode || !contentNode) return;

  try {
    const markdown = await loadMarkdownSupport();
    const requestedId = new URLSearchParams(location.search).get('id');
    const manifestResponse = await fetch('content/writeups/index.json', { cache: 'no-cache' });
    if (!manifestResponse.ok) throw new Error(`Writeup index request failed: ${manifestResponse.status}`);
    const manifest = await manifestResponse.json();
    const entries = Array.isArray(manifest.articles) ? manifest.articles : [];
    let selectedEntry = entries.find((entry) => String(typeof entry === 'object' ? entry.id : '') === String(requestedId));

    // Backward-compatible fallback for manifests that only contain file names.
    if (!selectedEntry && entries.every((entry) => typeof entry === 'string')) {
      const docs = await Promise.all(entries.map(async (file) => ({
        file,
        document: await markdown.fetchMarkdown(`content/writeups/${file}`)
      })));
      const match = docs.find(({ document }) => String(document.meta.id) === String(requestedId));
      if (match) selectedEntry = { id: requestedId, file: match.file };
    }

    if (!selectedEntry) throw new Error('Writeup not found.');
    const file = typeof selectedEntry === 'string' ? selectedEntry : selectedEntry.file;
    const { meta, body } = await markdown.fetchMarkdown(`content/writeups/${file}`);
    if (!meta.title) throw new Error('The writeup Markdown file is missing its title metadata.');

    document.title = `${meta.title} | ASHBO3N`;
    titleNode.innerHTML = `${escapeHTML(meta.title)}<span class="accent">.</span>`;
    if (summaryNode) summaryNode.textContent = meta.summary || '';
    if (categoryNode) categoryNode.textContent = meta.category || 'TECHNICAL DOCUMENTATION';
    if (metaNode) metaNode.innerHTML = '<span>TECHNICAL BREAKDOWN</span><span>AUTHORIZED TESTING CONTEXT</span>';

    const headingMatches = Array.from(body.matchAll(/^#{2,3}\s+(.+?)\s*#*\s*$/gm));
    if (tocNode) {
      tocNode.innerHTML = headingMatches.map((match) => {
        const heading = match[1].trim();
        return `<a href="#${markdown.slugify(heading)}">${escapeHTML(heading)}</a>`;
      }).join('');
    }

    const firstHeading = body.search(/^#{2,3}\s+/m);
    const leadMarkdown = firstHeading >= 0 ? body.slice(0, firstHeading).trim() : body.trim();
    const remainingMarkdown = firstHeading >= 0 ? body.slice(firstHeading).trim() : '';
    const leadHTML = leadMarkdown ? `<div class="article-lead">${markdown.renderMarkdown(leadMarkdown)}</div>` : '';
    contentNode.innerHTML = leadHTML + markdown.renderMarkdown(remainingMarkdown);

    // Delegate copy clicks so every fenced Markdown block gets the existing toast behaviour.
    contentNode.addEventListener('click', (event) => {
      const button = event.target.closest('[data-copy-code]');
      if (!button || !contentNode.contains(button)) return;
      const codeBlock = button.closest('.code-block');
      const sourceLines = codeBlock ? Array.from(codeBlock.querySelectorAll('.line-src')) : [];
      const code = sourceLines.map((line) => line.textContent.replace(/\u00a0/g, '')).join('\n');
      copyText(code);
    });
  } catch (error) {
    console.error('Writeup could not be loaded.', error);
    titleNode.textContent = 'WRITEUP NOT FOUND';
    if (summaryNode) summaryNode.textContent = '';
    if (categoryNode) categoryNode.textContent = 'TECHNICAL DOCUMENTATION';
    if (tocNode) tocNode.replaceChildren();
    contentNode.innerHTML = '<p>This writeup could not be loaded. Return to the <a href="writeups.html">writeup index</a>.</p>';
  }
});
