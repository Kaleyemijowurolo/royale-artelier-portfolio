# Royale Artelier

Portfolio website for Royale Artelier, the fashion label of Mercy Ebube Kayode.
Live at https://portfolio.royaleartelier.com

Built with [Next.js](https://nextjs.org) as a static export: `npm run build` writes plain HTML to `out/`,
and Netlify publishes that folder on every push to `main` (see `netlify.toml`).

## Working on it

```sh
npm install
npm run dev      # http://localhost:3000, updates as you edit
npm run build    # the production site in out/
```

## Where things live

| To change | Edit |
| --- | --- |
| Collections, looks, photo descriptions | `data/collections.js` |
| Events and their photos and videos | `data/events.js` |
| Email, phone, Instagram, skills | `lib/site.js` |
| Home page text (intro, about) | `app/page.jsx` |
| Colours, type, layout | `app/globals.css` |
| The top menu | `components/Nav.jsx` (built from the collections automatically) |

Photos and videos go in `public/`: collection photos in `public/images/` (JPEG, about 1200 px wide,
under 300 KB), event media in `public/events/<slug>/media/`.

### Add a look or a collection

Add the photos to `public/images/`, then add the look (or a whole collection block) in
`data/collections.js`. The section, its menu link and the photo viewer update by themselves.

### Add an event

1. Put the photos and videos in `public/events/<slug>/media/`. For each video, add a poster JPEG.
   Videos start faster on the web after `ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4`.
2. Add an entry at the top of `data/events.js`.

That's all: the event's page at `/events/<slug>/`, its card on `/events/` and its link-preview tags
are built from the entry.
