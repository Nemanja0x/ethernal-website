# Ethernal website

The public site uses the Next.js App Router, TypeScript and React. The six page routes are pre-rendered. Run the Next.js server in production for responsive image optimization.

## Local development

Use Node.js 20.9 or newer and npm. The production build was tested on Node.js 24.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Release

From a clean checkout, install development dependencies as well as production dependencies. The build uses TypeScript, Tailwind and PDFKit.

```sh
npm ci
npm audit
npm run build
npm start
```

Deploy with a Next.js host or run the production server behind HTTPS. Keep the public directory with the build. The canonical origin in `app/seo.ts` is [ethernal.tech](https://ethernal.tech). Restrict indexing of staging hosts at the hosting layer.

Before release, check the six routes on mobile and desktop, including the menu, project filters, audit report links, publication download and contact links. Confirm that the production host serves `/robots.txt`, `/sitemap.xml`, `/favicon.ico` and `/brand/social.png`.

## Editing content

- `app/` contains the pages and shared styles. Homepage sections live in `components/`.
- `components/projects.ts` supplies the project listings and the homepage selection.
- `app/audits/reviews.json` groups reviews by organization. Omit the report URL when a public report is unavailable. This keeps the review visible and excludes it from the “With report” filter.
- `data/publications.json` supplies the bibliography. Set a unique positive `selected` rank and a publication URL to feature a paper on About Us.
- `app/seo.ts` supplies page metadata and sitemap URLs. The social preview and logo are in `public/brand/`. Local DM Sans files and their license are in `public/fonts/`.

## Publication PDF

Run `npm run publications` after editing the list. Both `npm run dev` and `npm run build` also validate the data and regenerate the PDF if its inputs or the file changed. Commit `public/Ethernal-Publications.pdf` and `scripts/publications.sha256` with the source changes. Removing the checksum file forces a rebuild.
