# Web3 Labs Blog

The source of [blog.web3labs.com](https://blog.web3labs.com), a static site built with [Astro](https://astro.build) and published with GitHub Pages. Posts are Markdown files.

## Write a post

1. Create a folder in `src/content/posts/`. Its name becomes the URL: `my-new-post` is published at `/my-new-post/`.
2. Put the images in that folder, including a cover image. 1200 × 628 pixels suits link previews; larger is fine, as images are resized at build time.
3. Add an `index.md`:

   ```markdown
   ---
   title: "My new post"
   description: "One or two sentences for post lists, search engines and link previews."
   date: 2026-12-14
   author: conor
   cover: ./cover.png
   ---

   The text, in Markdown.

   ![What the picture shows](./diagram.png)
   *An italic line straight after an image becomes its caption.*
   ```

4. Push to `main`. The site updates a few minutes later.

Add `draft: true` to keep a post out of the published site. This repository is public, so anyone can still read the draft here.

New authors go in `src/data/authors.json`.

## Run it locally

Needs Node 22.23.4 or later.

```bash
npm install
npm run dev       # live preview, including drafts (search is not available here)
npm run build     # the full site, in dist/
npm run preview   # serve dist/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/posts/`, `src/content/pages/` | Posts, and the About and Web3j pages |
| `src/site.ts` | Site description, menu, and the top-right button |
| `src/data/redirects.json` | Old addresses and where they lead |
| `src/styles/global.css` | All styling |
| `src/lib/feed.ts` | The RSS feed, at `/rss.xml` and `/rss/` |
| `.github/workflows/deploy.yml` | Build and publish on every push to `main` |
