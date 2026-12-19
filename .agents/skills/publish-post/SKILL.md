---
name: publish-post
description: Publish, polish, illustrate, pin, or feature research notes (`notes`) and personal essays (`essays`) for Wang Rui's personal website. Use when the user drops a draft in `drafts/` (or pastes raw ideas), asks to polish/illustrate/publish an article, or asks to change pinned posts or which post is featured on the homepage.
---

# Personal Website Publishing Workflow

Site content lives under `content/` (with `content/index.json` as the manifest).

## 1. Intake & Polish (Never Publish Without Approval)
1. Read the user's raw draft from `drafts/` (or from chat).
2. Identify target section: `notes` (产品研究 / 竞品拆解 / 学习思考) or `essays` (个人随笔 / 想法碎片).
3. Polish the copy in Wang Rui's authentic, restrained, reflective voice — never fabricate experiences, metrics, quotes, or sources.
4. When requested or helpful, suggest/add diagrams (Mermaid) or clean illustrations/screenshots. Put draft images next to the draft or stage them cleanly before moving.
5. Present the polished draft (title, `homeTitle`, 1–2 line summary, tags, and body) to the user and **wait for explicit confirmation** before modifying `content/` or `content/index.json`.

## 2. Publish After Explicit Confirmation
1. Choose a short kebab-case slug (e.g., `xingye-review`, `first-essay`).
2. Create `content/<notes|essays>/<slug>/index.md` with the approved Markdown body.
   - Copy any referenced screenshots/images into `content/<notes|essays>/<slug>/screenshots/` (or matching relative path used inside `index.md`).
   - Copy any referenced archive files into `content/<notes|essays>/<slug>/references/`.
3. Update `content/index.json` (valid UTF-8 JSON without BOM) by adding an entry to `"notes"` or `"essays"`:
   ```json
   {
     "id": "<slug>",
     "title": "完整标题",
     "homeTitle": "首页两行短标题（可用 \\n 换行）",
     "date": "YYYY-MM-DD",
     "readTime": "约 N 分钟阅读",
     "tags": ["标签1", "标签2"],
     "summary": "1–2 句卡片摘要。",
     "cover": "content/<notes|essays>/<slug>/screenshots/xxx.webp",
     "path": "content/<notes|essays>/<slug>/index.md",
     "pinned": false,
     "featuredOnHome": false
   }
   ```
   - Omit `"cover"` (or set `""`) for essays without a cover image so the list renders the clean typographic cover card.
4. If the user asks to feature this post on the homepage, set `"featuredOnHome": true` on this entry and `false` on all other entries in the same section.
5. If the user asks to pin/unpin a post, toggle `"pinned": true|false` on that entry (multiple pinned posts are allowed; pinned posts sort first by date descending).

## 3. Homepage Selection & Sorting Rules (Implemented in `main.js`)
- **Homepage card (`featured` slot)**:
  1. First entry with `featuredOnHome: true` (labeled `精选研究` / `精选随笔`)
  2. Else newest entry with `pinned: true`
  3. Else newest entry by `date` (labeled `最新研究` / `最新随笔`)
  4. Else clean empty state (never fabricate placeholder essays).
- **Section list (`notes.html` / `essays.html`)**:
  - Sorted with `pinned: true` first (showing a subtle `置顶` badge), then `date` descending.

## 4. Verify After Publishing
1. Open the homepage (`index.html`), the target section (`notes.html` or `essays.html`), and the rendered article (`article.html?type=<notes|essays>&id=<slug>`) over HTTP (e.g. `http://localhost:8765/`).
2. Confirm images load, Mermaid renders cleanly (if present), no broken links, and zero console errors.
