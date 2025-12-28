# Glimmering Gems Showcase

This project is a React + Vite jewellery showcase (catalog + inquiry) with nested JSON data for gold and silver collections.

Quick start:

```bash
# install
pnpm install

# dev
pnpm dev

# build
pnpm build
```

Features:
- Home → Metal → Category → Items → Item Details flow
- Nested data in `src/data/jewellery.ts`
- Search by name/ID, filter by weight, breadcrumb navigation
- Lazy-loaded images, image zoom modal, sticky call button on mobile
- Custom order form (no backend)
## Development & Deployment

You can edit and run this project locally or deploy it as a static site.

Local development:

```bash
# install
npm install

# dev
npm run dev

# build
npm run build
```

Recommended static hosts: Vercel, Netlify, GitHub Pages, or S3 + CloudFront. To deploy to Vercel or Netlify, connect your repository and set the build command to `npm run build` and the publish directory to `dist` (or follow the platform's defaults).

This repository no longer depends on any third-party "Lovable" tooling; it's a standard React + Vite project.
