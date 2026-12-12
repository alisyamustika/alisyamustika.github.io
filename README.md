# alisyamustika.github.io

Career portfolio built with Next.js (App Router, static export) and deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

`next build` writes the static site to `out/`.

## Deployment

Pushes to `main` run `.github/workflows/nextjs.yml`, which builds the site and deploys `out/` to GitHub Pages.

One-time setup: in the repository settings, go to **Pages** and set **Source** to **GitHub Actions**.
