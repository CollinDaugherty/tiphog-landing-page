# TipHog site

Landing page, Privacy Policy, and Terms of Service for TipHog. Built with Astro, deployed to GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## What to edit

- `src/config.ts`: App Store ID, price line, icon, screenshots, rating, support email, owner name.
- `src/pages/privacy.md` and `src/pages/terms.md`: legal text. Update `updated` in the front matter when you change them.
- `public/`: icon, Open Graph image, and `screenshots/`.

## Before launch

1. Set `site` in `astro.config.mjs` to the real domain, and add `public/CNAME` containing that domain.
2. Fill in every `[bracketed]` placeholder in the legal pages and `config.ts`.
3. Set `appStoreId` once the app has one. That turns the badge into a link and adds the Smart App Banner.
4. Replace the badge text in `src/components/StoreBadge.astro` with Apple's official badge SVG.

## Deploying

Pushing to `main` builds and deploys through `.github/workflows/deploy.yml`. In the repo's Settings > Pages, set the source to "GitHub Actions".
