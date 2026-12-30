'use strict';

(function () {
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[character]));
  }

  function parseValue(raw) {
    const value = raw.trim();
    if (!value) return '';
    if (value.startsWith('"') || value.startsWith('[') || value.startsWith('{')) {
      try { return JSON.parse(value); } catch { /* Keep plain text below. */ }
    }
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  }

  function parseFrontMatter(markdown) {
    const source = String(markdown || '').replace(/^\uFEFF/, '');
    const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
    if (!match) return { meta: {}, body: source };
    const meta = {};
    match[1].split(/\r?\n/).forEach((line) => {
      const item = line.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/);
      if (item) meta[item[1]] = parseValue(item[2]);
    });
    return { meta, body: source.slice(match[0].length) };
  }

  function slugify(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function highlightLine(line) {
    const pattern = /(\/\/.*|#include\s*[^\n]*|#\s*[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:const|constexpr|if|else|return|void|int|unsigned|bool|auto|static_cast|reinterpret_cast|using|namespace|sizeof|nullptr|FALSE|TRUE|DWORD|HANDLE|BOOL|SIZE_T|LPVOID|LPCVOID|LPCWSTR|LPWSTR|HMODULE|FARPROC|LPSECURITY_ATTRIBUTES|LPTHREAD_START_ROUTINE|PAPCFUNC|ULONG_PTR|PDWORD|LPPROCESSENTRY32W|MEMORY_BASIC_INFORMATION|OVERLAPPED|PROCESSENTRY32W|SECURITY_ATTRIBUTES|VOID|WINAPI|CALLBACK|std|INFINITE|MEM_RESERVE|MEM_COMMIT|MEM_RELEASE|PAGE_READWRITE|PAGE_READONLY|PROCESS_QUERY_LIMITED_INFORMATION|GENERIC_READ|GENERIC_WRITE|CREATE_ALWAYS|OPEN_EXISTING|FILE_ATTRIBUTE_NORMAL|INVALID_HANDLE_VALUE|WAIT_OBJECT_0|WAIT_TIMEOUT|TH32CS_SNAPPROCESS)\b|\b\d+\b)/g;
    let html = '';
    let cursor = 0;
    for (const match of line.matchAll(pattern)) {
      html += escapeHtml(line.slice(cursor, match.index));
      const token = match[0];
      let cls = 'hl-keyword';
      if (token.startsWith('//') || token.startsWith('#')) cls = 'hl-comment';
      else if (token.startsWith('"') || token.startsWith("'")) cls = 'hl-string';
      else if (/^\d/.test(token)) cls = 'hl-number';
      else if (/^(DWORD|HANDLE|BOOL|SIZE_T|LPVOID|LPCVOID|LPCWSTR|LPWSTR|HMODULE|FARPROC|LPSECURITY_ATTRIBUTES|LPTHREAD_START_ROUTINE|PAPCFUNC|ULONG_PTR|PDWORD|LPPROCESSENTRY32W|MEMORY_BASIC_INFORMATION|OVERLAPPED|PROCESSENTRY32W|SECURITY_ATTRIBUTES|VOID)$/.test(token)) cls = 'hl-type';
      html += `<span class="${cls}">${escapeHtml(token)}</span>`;
      cursor = match.index + token.length;
    }
    return html + escapeHtml(line.slice(cursor));
  }

  function inlineMarkdown(text) {
    let value = escapeHtml(text);
    const placeholders = [];
    const hold = (html) => {
      const key = `\u0000${placeholders.length}\u0000`;
      placeholders.push(html);
      return key;
    };
    value = value.replace(/`([^`]+)`/g, (_, code) => hold(`<code>${code}</code>`));
    value = value.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|#[^\s)]+)\)/g, (_, label, url) => {
      const safeUrl = url.replace(/&amp;/g, '&');
      return hold(`<a href="${escapeHtml(safeUrl)}"${/^https?:/i.test(safeUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`);
    });
    value = value.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    value = value.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    value = value.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    return value.replace(/\u0000(\d+)\u0000/g, (_, index) => placeholders[Number(index)] || '');
  }

  function splitTableRow(line) {
    return line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, '|'));
  }

  function renderCodeBlock(code, language) {
    const label = (language || 'TEXT').toUpperCase();
    const lines = code.split('\n').map((line, index) =>
      `<span class="code-line"><span class="line-no" aria-hidden="true">${index + 1}</span><span class="line-src">${highlightLine(line)}</span></span>`
    ).join('');
    return `<div class="code-block"><div class="code-toolbar"><span>${escapeHtml(label)} / CODE</span><button class="copy-code" type="button" data-copy-code>COPY CODE</button></div><pre tabindex="0"><code>${lines}</code></pre></div>`;
  }

  function renderMarkdown(markdown) {
    const lines = String(markdown || '').replace(/\r/g, '').split('\n');
    const html = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i += 1; continue; }

      const fence = line.match(/^\s*```\s*([A-Za-z0-9_+.-]*)\s*$/);
      if (fence) {
        const codeLines = [];
        i += 1;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) codeLines.push(lines[i++]);
        if (i < lines.length) i += 1;
        html.push(renderCodeBlock(codeLines.join('\n'), fence[1] || 'text'));
        continue;
      }

      const heading = line.match(/^(#{1,3})\s+(.+?)\s*#*$/);
      if (heading) {
        const level = heading[1].length;
        const title = heading[2].trim();
        const id = slugify(title);
        html.push(`<h${level} id="${id}">${inlineMarkdown(title)}</h${level}>`);
        i += 1;
        continue;
      }

      if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
        html.push('<hr>'); i += 1; continue;
      }

      if (line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[i + 1])) {
        const headers = splitTableRow(line);
        const rows = [];
        i += 2;
        while (i < lines.length && lines[i].trim() && lines[i].includes('|')) rows.push(splitTableRow(lines[i++]));
        const head = headers.map((cell) => `<th scope="col">${inlineMarkdown(cell)}</th>`).join('');
        const body = rows.map((row) => `<tr>${headers.map((_, index) => `<td>${inlineMarkdown(row[index] || '')}</td>`).join('')}</tr>`).join('');
        html.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`);
        continue;
      }

      if (/^\s*>/.test(line)) {
        const quote = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) quote.push(lines[i++].replace(/^\s*>\s?/, ''));
        html.push(`<blockquote>${renderMarkdown(quote.join('\n'))}</blockquote>`);
        continue;
      }

      const listItem = line.match(/^\s*([-*+] |\d+\. )(.+)$/);
      if (listItem) {
        const ordered = /^\d/.test(listItem[1]);
        const items = [];
        while (i < lines.length) {
          const match = lines[i].match(/^\s*([-*+] |\d+\. )(.+)$/);
          if (!match || /^\d/.test(match[1]) !== ordered) break;
          items.push(`<li>${inlineMarkdown(match[2])}</li>`);
          i += 1;
        }
        html.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`);
        continue;
      }

      const paragraph = [line.trim()];
      i += 1;
      while (i < lines.length && lines[i].trim() &&
        !/^\s*```/.test(lines[i]) && !/^#{1,3}\s/.test(lines[i]) &&
        !/^\s*>/.test(lines[i]) && !/^\s*([-*+] |\d+\. )/.test(lines[i]) &&
        !(lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[i + 1]))) {
        paragraph.push(lines[i].trim());
        i += 1;
      }
      html.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`);
    }
    return html.join('\n');
  }

  async function fetchMarkdown(path) {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Unable to load ${path}: ${response.status}`);
    return parseFrontMatter(await response.text());
  }

  function plainText(markdown) {
    return String(markdown || '')
      .replace(/```[^\n]*\n([\s\S]*?)```/g, ' $1 ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/!?(\[([^\]]+)\])\([^)]+\)/g, '$2')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/[>*_~|]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  window.MDContent = { parseFrontMatter, renderMarkdown, fetchMarkdown, plainText, slugify };
})();
