// Events shown on /events/ and on each event's own page.
// To add an event: add an entry here (newest first), make a folder /events/<slug>/
// with a copy of hull-fashion-week/index.html (change data-event and the <title>),
// and put its photos and videos in /events/<slug>/media/.
// Each media item: {t:'photo'|'video', src, alt} plus, for videos, poster and dur (seconds).
window.EVENTS = [
  {
    slug: 'hull-fashion-week',
    name: 'Hull & East Yorkshire Fashion Week',
    part: 'The Grand Finale',
    date: '2026-06-06',
    venue: 'The Federation of Sport, Hull',
    cover: 'p2.jpg',
    intro: 'Royale Artelier showed at The Grand Finale of Hull & East Yorkshire Fashion Week, sending pieces from the AFRIQ and SIKA collections down the runway, together with bubus in satin, stripe and print.',
    media: [
      {t:'photo', src:'p1.jpg', alt:'Model on the runway in the AFRIQ patchwork bubu, filmed by a camera operator'},
      {t:'video', src:'v1.mp4', poster:'v1.jpg', dur:23, alt:'The runway seen from the audience during the show'},
      {t:'photo', src:'p2.jpg', alt:'Eight models backstage in Royale Artelier bubus in front of a park mural'},
      {t:'video', src:'v3.mp4', poster:'v3.jpg', dur:43, alt:'Royale Artelier looks walking the runway in front of the audience'},
      {t:'photo', src:'p3.jpg', alt:'Mercy Ebube Kayode backstage with her models in print, stripe and satin bubus'},
      {t:'video', src:'v2.mp4', poster:'v2.jpg', dur:9, alt:'A model walks the runway past the audience'},
      {t:'photo', src:'p4.jpg', alt:'Model in a black and white striped kaftan with a red flower in her hair'},
      {t:'video', src:'v4.mp4', poster:'v4.jpg', dur:7, alt:'A model in a print bubu on the runway'},
      {t:'photo', src:'p5.jpg', alt:'Mercy Ebube Kayode on the red carpet at Hull and East Yorkshire Fashion Week'},
      {t:'photo', src:'p6.jpg', alt:'Mercy Ebube Kayode on the red carpet beside the blue and yellow balloon arch'},
      {t:'photo', src:'p7.jpg', alt:'Mercy Ebube Kayode backstage with the founder of House of Tuyi'},
      {t:'photo', src:'p8.jpg', alt:'The Royale Artelier title card on screen at The Grand Finale'}
    ]
  }
];
