# JevisLab website

Single-page company site for JevisLab. Vite, React, TypeScript, TailwindCSS.

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

Opens at http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`). No extra config is needed.
4. Click **Deploy**.

Or from the terminal:

```bash
npx vercel
```

## SEO

The page ships with a title, description, canonical URL, robots directive, Open Graph and Twitter
cards, JSON-LD (Organization and WebSite), `public/robots.txt`, `public/sitemap.xml` and a 1200x630
share image (`public/og-image.png`).

Everything assumes the live address is **https://jevislab.com/**. If your domain differs, replace that
URL in `index.html` (canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD), `public/robots.txt` and
`public/sitemap.xml`. After deploying:

1. Add the site in [Google Search Console](https://search.google.com/search-console) and verify it.
2. Submit `https://jevislab.com/sitemap.xml` and request indexing for the home page.
3. Check the share card with a link-preview tool and the structured data with Google's Rich Results Test.

## Editing content

All copy lives in typed arrays in `src/content/`. Components map over them.
Product statuses are typed in `src/content/products.ts`; change the `status` field to update a tag.
Brand colours and font families are defined in `tailwind.config.ts`.
