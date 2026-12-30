# ASHBO3N — Static Website

A multi-page, client-side static website using the dark charcoal and muted sage visual system from the approved homepage design.

## Pages

- `index.html` — homepage
- `about.html` — profile and areas of interest
- `maldev.html` — searchable and filterable development article index
- `maldev-note.html?id=1` — reusable full Maldev article template
- `writeups.html` — searchable and filterable writeup index
- `api-search.html` — local Windows API reference search
- `404.html` — static not-found page

## Run locally

No build tools, package manager, backend, database or framework are required. From this directory, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. You can also use the VS Code Live Server extension.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the **contents** of this directory to the repository root.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site (usually `main`) and the `/ (root)` folder, then save.
5. Wait for the Pages deployment to complete; the published URL will appear in the Pages settings.

All local page and asset links are relative, so the site works as a GitHub Pages project site as well as a user site. No Jekyll processing is needed (`.nojekyll` is included).

## Responsive behaviour

The same site adapts to the browser viewport rather than detecting an operating system. Fluid widths and typography cover large desktop displays, laptops, tablets and narrow mobile screens. Navigation, article reading columns, certification panels and the lab index reflow at smaller widths. The layout is the same on Windows, macOS and Linux browsers.

## Interactions

- Responsive top navigation with a mobile menu.
- Search and category filters on Maldev and Writeups pages.
- Full Maldev articles open as separate reading pages.
- Writeup articles use a responsive reading layout, contents navigation, syntax-highlighted code and copy feedback.
- About page includes completed and in-progress certification sections plus a searchable/filterable compact lab index.
- API search filters by text and category, expands function details, links to Microsoft Learn and copies signatures.
- All search and filter logic runs in the browser. Maldev articles and API reference entries are fetched from local Markdown files in `content/maldev/` and `content/apis/`.

## Personalise the site

- Update the Hashnode and YouTube links in the footer of each HTML page. The GitHub link currently points to `https://github.com/Shaurya832`.
- Add or edit Maldev articles as `.md` files in `content/maldev/`. Update `content/maldev/index.json` with the new filename so it appears in the index.
- Edit the completed and in-progress certification rows in `about.html` with your details. Add lab rows inside `[data-lab-list]`; use the existing `data-lab-tags` values (`web`, `windows`, `active-directory`) so the filters work. Add achievements to the same page.
- Add or edit API entries as `.md` files in `content/apis/`. Update `content/apis/index.json` with the new filename so it appears in API Search. Keep the API metadata in the Markdown frontmatter and the reference content in its Markdown body.

## Fonts and external resources

The site imports Arvo (headings), DM Sans (body), IBM Plex Mono (technical labels) and Plus Jakarta Sans (wordmark) from Google Fonts. When Google Fonts is unavailable, the browser uses the specified fallback fonts. All page content, styles and interactive data are local; the fonts are the only runtime external dependency.

The API Search page links to Microsoft Learn for authoritative API documentation. Clipboard copy requires a secure context such as HTTPS or localhost in modern browsers.


## Markdown content workflow

Maldev, API and Writeups content is stored in individual Markdown files rather than HTML markup or JavaScript article arrays. Each entry is a separate Markdown file with a small YAML-style frontmatter block.

- Maldev article: create `content/maldev/my-article.md`, set `id`, `title`, `category`, `summary`, `readTime` and `tags` in the frontmatter, write the article with Markdown headings and fenced code blocks, then add `my-article.md` to `content/maldev/index.json`.
- API reference: create `content/apis/myfunction.md`, set `id`, `name`, `category`, `description` and `docs` in the frontmatter, then add the function prototype, arguments table, structure notes, sample code and behaviour notes in the Markdown body. Add `myfunction.md` to `content/apis/index.json`.
- Supported body syntax includes headings, paragraphs, bold/italic text, inline code, links, ordered/unordered lists, tables, blockquotes and fenced code blocks. Code blocks receive line numbers, syntax highlighting and copy buttons automatically.
- The JavaScript handles loading, search, rendering and copy interactions; it does not contain the article/API content.

Because the browser loads `.md` files with `fetch()`, preview the site through a local web server instead of opening an HTML file directly with `file://`. From the website root, run `python -m http.server 8000` and open `http://localhost:8000`.

Additional static routes: `api.html?id=OpenProcess` opens an API reference entry; `writeup.html?id=1` opens a writeup article; `maldev-note.html?id=process-handles-access-rights` opens a Maldev article. No backend or build step is required. Code copy controls use the browser Clipboard API (secure context required, such as GitHub Pages HTTPS), with a fallback for local preview.


### Writeups

- Add a writeup as `content/writeups/my-writeup.md`.
- Put `id`, `title`, `category`, `tags`, `summary`, `language` and `order` in the YAML-style frontmatter.
- Write the article body using Markdown headings, tables, lists and fenced code blocks. Code blocks are syntax-highlighted and receive the existing copy button automatically.
- Add the filename and its public `id` to `content/writeups/index.json` under `articles`.
- `writeups.html` is only the listing-page shell. `assets/js/site.js` reads the manifest and Markdown files to build the searchable/filterable index. `writeup.html` plus `assets/js/writeup-detail.js` loads the selected Markdown file and builds the article page and table of contents. Do not add article titles or article bodies to the HTML/JavaScript files.
