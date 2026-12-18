import Link from 'next/link';
import Nav from '@/components/Nav';
import FooterBand from '@/components/FooterBand';
import EventGallery from '@/components/EventGallery';
import { events } from '@/data/events';
import { formatDate, mediaCount, mediaPath } from '@/lib/format';
import { site } from '@/lib/site';

// One page per entry in data/events.js, built ahead of time.
export const dynamicParams = false;
export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  const cover = mediaPath(e.slug, e.cover);
  const description = `${site.name} at ${e.name}, ${e.venue}: ${mediaCount(e.media)}.`;
  return {
    title: e.name,
    description,
    alternates: { canonical: `/events/${e.slug}/` },
    openGraph: { type: 'website', url: `/events/${e.slug}/`, title: `${e.name} · ${site.name}`, description, images: [cover] },
    twitter: { card: 'summary_large_image', images: [cover] },
  };
}

export default async function EventPage({ params }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  return (
    <>
      <Nav current="events" />
      <header className="band dark">
        <div className="in">
          <p className="crumb"><Link href="/events/">Events</Link> / <span>{e.part}</span></p>
          <h1 className="pagetitle">{e.name}</h1>
          <p className="lede">{e.intro}</p>
          <div className="meta">
            <div><b>{formatDate(e.date)}</b>Date</div>
            <div><b>{e.venue}</b>Venue</div>
            <div><b>{mediaCount(e.media)}</b>Photos and videos</div>
          </div>
        </div>
      </header>
      <main className="band">
        <div className="in">
          <EventGallery event={e} />
        </div>
      </main>
      <FooterBand />
    </>
  );
}
