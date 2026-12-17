# Royale Artelier

Portfolio website for Royale Artelier, the fashion label of Mercy Ebube Kayode.

A static site with no build step: `index.html` plus photos in `images/`. Netlify publishes the repository root on every push to `main`.

## Updating the site

- **Text:** edit `index.html`. Collection and look text lives in the `COLS` list near the bottom; archive entries are in `ARCH`.
- **Photos:** add JPEGs to `images/` (about 1200 px wide, under 300 KB), then reference them in `COLS` as `[ 'id', 'description' ]`. File names follow `<collection>-<number>.jpg`.
- Push to `main` and Netlify redeploys automatically.

## Events

- `/events/` lists every event; each event has its own page at `/events/<slug>/`.
- Event details and the list of photos and videos live in `events/events.js` (newest event first).
- **To add an event:** create `events/<slug>/media/` with the photos (JPEG, about 1400 px) and videos (MP4, H.264), plus a poster JPEG for each video. Copy `events/hull-fashion-week/index.html` to `events/<slug>/index.html` and change `data-event`, the `<title>` and the meta tags. Then add an entry to `events/events.js`.
- Videos play better on the web with `ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4`.
