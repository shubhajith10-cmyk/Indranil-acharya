# Prof. Indranil Acharya — Academic Website

Static Astro website built from the authoritative academic record (`CV INDRANIL ACHARYA 28.05.2026.pdf`).

## Local Preview & Build

```bash
npm install
npm run dev      # Start local dev server at http://localhost:4321
npm run build    # Build production static site into dist/
npm run preview  # Preview the production dist/ build locally
```

## Deploying to Hostinger (`public_html`)

1. Run `npm run build`.
2. Upload the contents of `dist/` directly into your Hostinger `public_html/` directory.
3. Do **not** upload `source/` or `audit/` (both are excluded from `dist/` and ignored in `.gitignore`).

## Editing Data & Adding Media

- **Structured Data**: Edit `src/data/cv.json` (fields include `cover`, `buyLinks`, `description`, `photos`, and `sourceUrls` per record).
- **Book Covers**: Place images under `public/images/books/{slug}/cover.jpg` and set `"cover": "/images/books/{slug}/cover.jpg"` on the matching entry in `src/data/cv.json`.
- **Lecture Photographs**: Place images under `public/images/lectures/{slug}/` and add `{ "src": "/images/lectures/{slug}/photo-1.jpg", "alt": "...", "caption": "..." }` to the `photos` array on the matching entry in `src/data/cv.json`.
- **Rebuild**: Run `npm run build` after any data or media update.
