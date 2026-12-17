# Royale Artelier

Portfolio website for Royale Artelier, the fashion label of Mercy Ebube Kayode.

A static site with no build step: `index.html` plus photos in `images/`. Netlify publishes the repository root on every push to `main`.

## Updating the site

- **Text:** edit `index.html`. Collection and look text lives in the `COLS` list near the bottom; archive entries are in `ARCH`.
- **Photos:** add JPEGs to `images/` (about 1200 px wide, under 300 KB), then reference them in `COLS` as `[ 'id', 'description' ]`. File names follow `<collection>-<number>.jpg`.
- Push to `main` and Netlify redeploys automatically.
