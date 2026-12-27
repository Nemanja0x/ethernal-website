# Ethernal website — v0.1

A functional Next.js homepage prototype based on the agreed visual direction.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Structure
- `app/` — Next.js app entry point and global styles
- `components/` — header, brand mark, hero and homepage sections
- `public/brand/` — supplied original logo and transparent gradient symbol
- `public/images/` — the two approved technical visuals

## Notes
- Navigation labels and project descriptions are draft content for review.
- The existing `ethernal.tech` website is not changed or connected to this project.
- Background animation is intentionally postponed until the static design is approved.
- Replace `info@ethernal.tech` if another public contact address should be used.

## Research publications

Edit `data/publications.json` to add a publication once its authorship is clear.
Use a new stable id, title, ordered authors, venue and numeric year. Add an HTTPS
`url` and a unique positive integer `selected` to feature a paper on About Us.
The list follows selected order. The PDF includes every entry in reverse
chronological order. Unconfirmed entries belong outside this public dataset.

Run `npm run publications` to refresh `public/Ethernal-Publications.pdf` after
editing the data during development. Both `npm run dev` and `npm run build`
regenerate the PDF at startup. Commit the refreshed PDF with the data.
