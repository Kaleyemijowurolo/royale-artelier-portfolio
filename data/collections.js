// Every collection shown on the home page, in page order.
// To add a collection: copy one block, give it a new id, and put its photos in public/images/.
//
//   id       the section's link, e.g. /#afriq
//   menu     the short name in the top menu
//   label    the small line above the title
//   theme    'dark', 'light' or 'deep' (a warmer near-black)
//   shape    how photos are cropped: 'portrait' (2:3), 'classic' (3:4) or 'natural' (no crop;
//            give width and height)
//   looks    each look: a name, a description and its photos.
//            Photo: { file, alt } (alt describes the photo for screen readers and search)

export const collections = [
  {
    id: 'new-chapter',
    name: 'A New Chapter',
    menu: 'A New Chapter',
    label: '2026 collection',
    theme: 'dark',
    shape: 'portrait',
    intro: 'Distinctive silhouettes, expressive details and modern styling, made so women can express their personalities effortlessly. Each design is a different reading of confidence and self-expression, true to the house philosophy: My Style, My Story.',
    looks: [
      {
        name: 'Monochrome fringe',
        description: 'Oversized black and ivory print kimono jacket with raffia fringe at the sleeves, over matching wide-leg trousers.',
        photos: [
          { file: 'look-9769.jpg', alt: 'Two models in matching black and ivory fringed kimono sets' },
          { file: 'look-9771.jpg', alt: 'Side view of the black and ivory fringed kimono sets' },
          { file: 'look-9775.jpg', alt: 'Back and side view of the fringed kimono sets' },
        ],
      },
      {
        name: 'Scarlet garden',
        description: 'Relaxed red and green print shirt with dropped shoulders, worn with fluid wide-leg trousers.',
        photos: [
          { file: 'look-9765.jpg', alt: 'Model in a red and green print shirt and wide-leg trousers' },
          { file: 'look-9751.jpg', alt: 'Red print set beside the purple print set' },
        ],
      },
      {
        name: 'Violet bloom',
        description: 'Wrap-front purple print jacket with wide sleeves and matching palazzo trousers.',
        photos: [
          { file: 'look-9764.jpg', alt: 'Model in a purple print jacket and wide-leg trousers' },
          { file: 'look-9754.jpg', alt: 'Purple and red print sets, side view' },
          { file: 'look-9759.jpg', alt: 'Purple print set standing, red print set seated' },
        ],
      },
      {
        name: 'Wine stripe',
        description: 'Boxy short-sleeved shirt and straight trousers in a hand-drawn wine and blush stripe.',
        photos: [
          { file: 'look-9779.jpg', alt: 'Model in a wine and blush striped shirt and trousers with a black bag' },
          { file: 'look-9783.jpg', alt: 'Back view of the striped shirt and trousers' },
        ],
      },
      {
        name: 'Grey balloon',
        description: 'Gathered balloon trousers in a fine grey print, paired with a black tee carrying a print panel.',
        photos: [
          { file: 'look-9786.jpg', alt: 'Model in grey print balloon trousers and a black tee' },
          { file: 'look-9788.jpg', alt: 'Back view of the grey print balloon trousers' },
        ],
      },
      {
        name: 'Red dungaree',
        description: 'Wide-leg dungarees in a red and white patchwork print, worn over a fitted black tee.',
        photos: [
          { file: 'look-9795.jpg', alt: 'Model in red and white print dungarees with sunglasses' },
          { file: 'look-9798.jpg', alt: 'Red print dungarees worn with the bib folded down' },
        ],
      },
    ],
  },
  {
    id: 'afriq',
    name: 'The AFRIQ Collection',
    menu: 'AFRIQ',
    label: '2026 collection',
    theme: 'light',
    shape: 'classic',
    intro: 'A celebration of African cultural heritage, reimagining traditional African fashion for a contemporary global audience. The name AFRIQ carries a deep pride in African identity, craftsmanship and cultural expression.',
    looks: [
      {
        name: 'Patchwork bubu',
        description: 'Panels of green, red, white and brown wave and stripe print pieced into a flowing floor-length bubu, finished with a solid brown V-yoke.',
        photos: [
          { file: 'afriq-4216.jpg', alt: 'Model in a green, red and brown patchwork bubu against a wood-panelled wall' },
          { file: 'afriq-4236.jpg', alt: 'Patchwork bubu on a staircase landing' },
          { file: 'afriq-4230.jpg', alt: 'Patchwork bubu walking down a stone staircase' },
          { file: 'afriq-4240.jpg', alt: 'Patchwork bubu beside a large abstract painting' },
          { file: 'afriq-4251.jpg', alt: 'Patchwork bubu in front of a stone wall with bougainvillea' },
          { file: 'afriq-4225.jpg', alt: 'Close view of the brown yoke and printed sleeves among plants' },
          { file: 'afriq-4249.jpg', alt: 'Patchwork bubu on a balcony against the sky' },
          { file: 'afriq-4262.jpg', alt: 'Patchwork bubu, seated outdoors' },
        ],
      },
      {
        name: 'Navy stripe bubu',
        description: 'Deep navy bubu with a soft sheen, cut with a bold diagonal panel of rust, gold and navy stripes.',
        photos: [
          { file: 'afriq-4268.jpg', alt: 'Model in a navy bubu with a diagonal striped panel in a wood-panelled corridor' },
          { file: 'afriq-4272.jpg', alt: 'Navy striped bubu, arm raised against the wall' },
          { file: 'afriq-4278.jpg', alt: 'Navy striped bubu in a long corridor' },
          { file: 'afriq-4280.jpg', alt: 'Full length of the navy striped bubu in the corridor' },
        ],
      },
    ],
  },
  {
    id: 'sika',
    name: 'SIKA: The Bubu Collection',
    menu: 'Sika',
    label: 'Launched April 2026',
    theme: 'deep',
    shape: 'portrait',
    intro: 'Inspired by the timeless elegance and cultural significance of the traditional African bubu. Sika, a Ghanaian word associated with wealth, stands for the richness of African heritage, craftsmanship and identity: effortless femininity, made for the contemporary global wardrobe.',
    looks: [
      {
        name: 'Gold midi',
        description: 'Knee-length bubu in a gold, orange and green strip print, with deep side pockets.',
        photos: [
          { file: 'sika-5466.jpg', alt: 'Model in a knee-length gold and orange strip print bubu' },
          { file: 'sika-5474.jpg', alt: 'Side view of the gold midi bubu' },
        ],
      },
      {
        name: 'Zigzag',
        description: 'Knee-length bubu in an orange, black and white zigzag print, with a mustard yoke and patch pockets.',
        photos: [
          { file: 'sika-5479.jpg', alt: 'Model holding out the sleeve of a zigzag print bubu with mustard yoke' },
          { file: 'sika-5480.jpg', alt: 'Back view of the zigzag print bubu' },
        ],
      },
      {
        name: 'Mustard and wine',
        description: 'Floor-length bubu in a mustard pictorial print, edged in wine at the neckline and sleeves.',
        photos: [
          { file: 'sika-5483.jpg', alt: 'Model in a floor-length mustard print bubu with wine trim' },
          { file: 'sika-5486.jpg', alt: 'Side view of the mustard and wine bubu' },
          { file: 'sika-5487.jpg', alt: 'Back view of the mustard and wine bubu' },
        ],
      },
      {
        name: 'Brown diamond',
        description: 'Floor-length bubu in a brown, orange and cream diamond print.',
        photos: [
          { file: 'sika-5491.jpg', alt: 'Model in a floor-length brown diamond print bubu' },
          { file: 'sika-5494.jpg', alt: 'Side view of the brown diamond bubu' },
        ],
      },
      {
        name: 'Blue block',
        description: 'Floor-length bubu in blocks of sky blue, orange and black strip print.',
        photos: [
          { file: 'sika-5496.jpg', alt: 'Model with arms open in a blue, orange and black block print bubu' },
          { file: 'sika-5499.jpg', alt: 'Back view of the blue block bubu' },
          { file: 'sika-5501.jpg', alt: 'Close view of the blue block bubu neckline' },
        ],
      },
      {
        name: 'Amber and saffron',
        description: 'Two floor-length bubus: one in an orange and red geometric print, one in an orange and green strip print.',
        photos: [
          { file: 'sika-5503.jpg', alt: 'Model in an orange and red geometric print bubu' },
          { file: 'sika-5507.jpg', alt: 'Model in an orange and green strip print bubu' },
        ],
      },
    ],
  },
  {
    id: 'bridal',
    name: 'The Bridal Collection',
    menu: 'Bridal',
    label: '2022 collection',
    theme: 'light',
    shape: 'natural',
    intro: 'A celebration of femininity, individuality and the timeless beauty of the modern bride. Classical bridal elegance meets contemporary couture in sculptural silhouettes, structured corsetry, intricate lace, dramatic floral embellishment and flowing trains, so every bride can tell her own story.',
    looks: [
      {
        name: 'Lace illusion column',
        description: 'Ivory column gown with a sheer illusion neckline and sleeves, 3D lace appliqué across the shoulders and a softly gathered bodice.',
        photos: [
          { file: 'bridal-1.jpg', alt: 'Bride in an ivory column gown with lace appliqué shoulders and sheer sleeves, holding white peonies', width: 934, height: 1080 },
        ],
      },
      {
        name: 'Corseted lace ball gown',
        description: 'Boned corset bodice under high-neck lace sleeves, over a full satin skirt that sweeps into a long train.',
        photos: [
          { file: 'bridal-2.jpg', alt: 'Bride in a corseted ball gown with high-neck lace sleeves and a long satin train', width: 922, height: 1080 },
        ],
      },
      {
        name: 'The bridal line-up',
        description: 'Six brides, six personalities: a lace mermaid gown with a train of sculpted fabric roses, an off-shoulder lace gown with an overskirt, the corseted ball gown, a one-shoulder draped midi, a sweetheart gown with a cascading ruffled skirt, and a lace bodice with a pearl-embellished cathedral veil.',
        photos: [
          { file: 'bridal-3.jpg', alt: 'Six brides in Royale Artelier bridal gowns, one seated on an ivory sofa', width: 1080, height: 886 },
        ],
      },
    ],
  },
  {
    id: 'regalia',
    name: 'The Regalia Collection',
    menu: 'Regalia',
    label: '2023 collection',
    theme: 'deep',
    shape: 'natural',
    intro: 'Inspired by the grandeur of African royalty, traditional textile artistry and the commanding presence of feminine elegance. Heritage meets contemporary couture in bold, architectural silhouettes.',
    looks: [
      {
        name: 'Royal purple',
        description: 'Halter corset gown in a purple woven stripe with diamond motifs: a sweetheart bodice with curved seaming, a deep fringed peplum at the hip and a pointed handkerchief overskirt over a slim column.',
        photos: [
          { file: 'regalia-1.jpg', alt: 'Purple woven corset gown with a fringed peplum and pointed overskirt on a dress form', width: 809, height: 1080 },
        ],
      },
      {
        name: 'Midnight geometric',
        description: 'The same architectural silhouette in a black woven stripe with blue, gold and white geometric motifs, finished with a black fringe.',
        photos: [
          { file: 'regalia-2.jpg', alt: 'Black, blue and gold geometric corset gown with a black fringed peplum on a dress form', width: 810, height: 1080 },
        ],
      },
      {
        name: 'Crimson',
        description: 'The silhouette in a crimson woven stripe with gold and cream detail, piped corset seams and a red fringe.',
        photos: [
          { file: 'regalia-3.jpg', alt: 'Crimson woven corset gown with piped seams and a red fringed peplum on a dress form', width: 732, height: 1080 },
        ],
      },
    ],
  },
];

// The three photos across the top of the home page.
export const heroPhotos = ['look-9769.jpg', 'look-9751.jpg', 'look-9795.jpg'];
