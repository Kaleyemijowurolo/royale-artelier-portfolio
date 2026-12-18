// Events, newest first. Each event gets its own page at /events/<slug>/.
//
// To add an event:
//   1. Put its photos and videos in public/events/<slug>/media/
//      (photos: JPEG about 1600 px; videos: MP4 H.264, plus a poster JPEG for each video).
//   2. Add an entry below. Nothing else to copy: the page is built from this entry.
//
//   date     'YYYY-MM-DD', or just 'YYYY' if the day is not known
//   cover    the photo used on the events list and in link previews
//   media    { type: 'photo', file, alt } or { type: 'video', file, poster, seconds, alt }

export const events = [
  {
    slug: 'hana-2026',
    name: 'HANA: Humber All Nation Alliance 2026',
    part: 'Stall and community showcase',
    date: '2026',
    venue: 'Hull Minster',
    cover: 'p11.jpg',
    intro: 'Royale Artelier took a stall at the Humber All Nation Alliance 2026 celebration, showing brocade kimonos, fringed print kimonos, adire and tie-dye pieces and cowrie-trimmed separates, and joined the communities on stage for the finale.',
    media: [
      { type: 'photo', file: 'p14.jpg', alt: 'Visitors gather at the Royale Artelier stall under the tall leaded windows' },
      { type: 'photo', file: 'p9.jpg', alt: 'Mercy Ebube Kayode behind the Royale Artelier stall, with the rail and the banner' },
      { type: 'video', file: 'v1.mp4', poster: 'v1.jpg', seconds: 48, alt: 'Walking round the stall: the banner, the rail and the folded prints' },
      { type: 'photo', file: 'p2.jpg', alt: 'The rail: a red and green dyed shirt, a pink smocked top and dress, and black trousers with cowrie shells' },
      { type: 'photo', file: 'p1.jpg', alt: 'A sage and gold brocade kimono held up for visitors beneath the stained glass' },
      { type: 'photo', file: 'p3.jpg', alt: 'Mercy Ebube Kayode shows the black and white fringed kimono as a visitor tries the brocade kimono' },
      { type: 'photo', file: 'p6.jpg', alt: 'Mercy Ebube Kayode with visitors wearing the black and white fringed kimono and the pink floral brocade bubu' },
      { type: 'photo', file: 'p7.jpg', alt: 'Trying on the black and white fringed kimono in the nave' },
      { type: 'photo', file: 'p4.jpg', alt: 'Mercy Ebube Kayode holds up a patchwork print piece in purple, green and orange' },
      { type: 'photo', file: 'p5.jpg', alt: 'Mercy Ebube Kayode unfolds an orange adire print for a visitor' },
      { type: 'photo', file: 'p13.jpg', alt: 'Mercy Ebube Kayode shows a blue and white print piece, with kente cloth below' },
      { type: 'photo', file: 'p11.jpg', alt: 'Mercy Ebube Kayode talking with visitors at the Royale Artelier stall' },
      { type: 'photo', file: 'p12.jpg', alt: 'A visitor in embroidered lace and a gold gele looks over the folded pieces' },
      { type: 'photo', file: 'p15.jpg', alt: 'Mercy Ebube Kayode folds the pink floral brocade on the table' },
      { type: 'photo', file: 'p8.jpg', alt: 'Mercy Ebube Kayode at the stall, in front of the black and white fringed kimono' },
      { type: 'photo', file: 'p10.jpg', alt: 'Mercy Ebube Kayode on stage with the other communities for the finale of the celebration' },
    ],
  },
  {
    slug: 'hull-fashion-week',
    name: 'Hull & East Yorkshire Fashion Week',
    part: 'The Grand Finale',
    date: '2026-06-06',
    venue: 'The Federation of Sport, Hull',
    cover: 'p3.jpg',
    intro: 'Royale Artelier showed at The Grand Finale of Hull & East Yorkshire Fashion Week, sending pieces from the AFRIQ and SIKA collections down the runway, together with bubus in satin, stripe and print.',
    media: [
      { type: 'photo', file: 'p1.jpg', alt: 'Model on the runway in the AFRIQ patchwork bubu, filmed by a camera operator' },
      { type: 'video', file: 'v1.mp4', poster: 'v1.jpg', seconds: 23, alt: 'The runway seen from the audience during the show' },
      { type: 'photo', file: 'p2.jpg', alt: 'Eight models backstage in Royale Artelier bubus in front of a park mural' },
      { type: 'video', file: 'v3.mp4', poster: 'v3.jpg', seconds: 43, alt: 'Royale Artelier looks walking the runway in front of the audience' },
      { type: 'photo', file: 'p3.jpg', alt: 'Mercy Ebube Kayode backstage with her models in print, stripe and satin bubus' },
      { type: 'video', file: 'v2.mp4', poster: 'v2.jpg', seconds: 9, alt: 'A model walks the runway past the audience' },
      { type: 'photo', file: 'p4.jpg', alt: 'Model in a black and white striped kaftan with a red flower in her hair' },
      { type: 'video', file: 'v4.mp4', poster: 'v4.jpg', seconds: 7, alt: 'A model in a print bubu on the runway' },
      { type: 'photo', file: 'p5.jpg', alt: 'Mercy Ebube Kayode on the red carpet at Hull and East Yorkshire Fashion Week' },
      { type: 'photo', file: 'p6.jpg', alt: 'Mercy Ebube Kayode on the red carpet beside the blue and yellow balloon arch' },
      { type: 'photo', file: 'p7.jpg', alt: 'Mercy Ebube Kayode backstage with the founder of House of Tuyi' },
      { type: 'photo', file: 'p8.jpg', alt: 'The Royale Artelier title card on screen at The Grand Finale' },
    ],
  },
];

// The photo in the Events band on the home page.
export const homeTeaser = { event: 'hull-fashion-week', file: 'p3.jpg' };
