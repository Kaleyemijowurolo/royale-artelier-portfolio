import Nav from '@/components/Nav';
import Collection from '@/components/Collection';
import PhotoButton from '@/components/PhotoButton';
import PhotoGallery from '@/components/PhotoGallery';
import { collections, heroPhotos } from '@/data/collections';
import { events, homeTeaser } from '@/data/events';
import { mediaPath } from '@/lib/format';
import { site } from '@/lib/site';

const ogImage = { url: '/og-image.jpg', width: 1200, height: 630 };

export const metadata = {
  description: `${site.name}: contemporary fashion by Nigerian-born designer ${site.designer}. Collections ${collections.map((c) => c.menu).join(', ')}. ${site.motto}`,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title: site.name, description: `Contemporary fashion by ${site.designer}. ${site.motto}`, images: [ogImage] },
  twitter: { card: 'summary_large_image', images: [ogImage.url] },
};

// Every collection photo in page order, for the viewer.
const allPhotos = collections.flatMap((c) =>
  c.looks.flatMap((look) => look.photos.map((p) => ({
    type: 'photo', src: `/images/${p.file}`, alt: p.alt, caption: `${look.name}, ${c.name}`,
  }))));
const findPhoto = (file) => allPhotos.find((p) => p.src === `/images/${file}`);

const teaserEvent = events.find((e) => e.slug === homeTeaser.event) || events[0];
const teaserFile = teaserEvent && (teaserEvent.slug === homeTeaser.event ? homeTeaser.file : teaserEvent.cover);
const teaserAlt = teaserEvent?.media.find((m) => m.file === teaserFile)?.alt || teaserEvent?.name;

export default function Home() {
  const phoneHref = `tel:${site.phone.replace(/\s/g, '')}`;
  return (
    <>
      <Nav home />
      <PhotoGallery photos={allPhotos}>
        <header className="band hero" id="top">
          <div className="in">
            <h1>Royale <i>Artelier</i></h1>
            <div className="herorow">
              <p>A contemporary fashion label by Nigerian-born designer {site.designer}, built on craftsmanship, cultural expression, individuality and storytelling. Based in Hull.</p>
              <span className="motto">{site.motto}</span>
            </div>
          </div>
          <div className="trip">
            {heroPhotos.map((file) => <PhotoButton key={file} src={`/images/${file}`} alt={findPhoto(file)?.alt || ''} lazy={false} />)}
          </div>
        </header>

        {collections.map((c) => <Collection key={c.id} collection={c} />)}

        {teaserEvent && (
          <section className="band dark evband" id="events-teaser">
            <a className="in evlink" href="/events/">
              <img src={mediaPath(teaserEvent.slug, teaserFile)} alt={teaserAlt} loading="lazy" width={1080} height={810} />
              <span className="evtxt">
                <span className="yr">Events</span>
                <span className="evh">On the runway and in the community</span>
                <span className="evp">{events.map((e) => e.name).join(' and ')}. Photos and videos from each event.</span>
                <span className="evgo">See the events</span>
              </span>
            </a>
          </section>
        )}

        <section className="band about" id="about">
          <div className="in ab">
            <figure>
              <img src="/images/look-9765.jpg" alt={`${site.designer} in a red and green print shirt and wide-leg trousers from A New Chapter`} loading="lazy" />
              <figcaption>{site.designer} in the Scarlet garden look, A New Chapter 2026</figcaption>
            </figure>
            <div>
              <h2>{site.designer}</h2>
              <blockquote>{site.motto}</blockquote>
              <p>{site.designer} is a Nigerian-born fashion designer, entrepreneur and creative director, and the founder and creative director of {site.name}, a contemporary fashion brand built around craftsmanship, cultural expression, individuality and storytelling.</p>
              <p>Mercy believes fashion is more than clothing: what people wear can communicate identity, celebrate heritage and tell personal stories. Her design combines her Nigerian and wider African cultural influences with contemporary fashion, creating pieces that speak to both heritage and modern expression.</p>
              <ul className="skills" aria-label="Skills">{site.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="band dark" id="contact">
          <div className="in">
            <div className="contact">
              <h2>Let’s create your story</h2>
              <dl className="cl">
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                <div><dt>Phone</dt><dd><a href={phoneHref}>{site.phone}</a></dd></div>
                <div><dt>Instagram</dt><dd><a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener">@{site.instagram}</a></dd></div>
                <div><dt>Studio</dt><dd>{site.studio}</dd></div>
              </dl>
            </div>
            <footer className="foot ruled">
              <span>© {new Date().getFullYear()} {site.name}</span>
              <span>Founder and creative director: {site.designer}</span>
            </footer>
          </div>
        </section>
      </PhotoGallery>
    </>
  );
}
