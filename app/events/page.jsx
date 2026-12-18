import Link from 'next/link';
import Nav from '@/components/Nav';
import FooterBand from '@/components/FooterBand';
import { events } from '@/data/events';
import { formatDate, mediaCount, mediaPath } from '@/lib/format';
import { site } from '@/lib/site';

const cover = events[0] && mediaPath(events[0].slug, events[0].cover);

export const metadata = {
  title: 'Events',
  description: `${site.name} at fashion weeks, shows and community events: photos and videos from each event.`,
  alternates: { canonical: '/events/' },
  openGraph: { type: 'website', url: '/events/', title: `Events · ${site.name}`, images: cover ? [cover] : [] },
  twitter: { card: 'summary_large_image', images: cover ? [cover] : [] },
};

export default function EventsPage() {
  return (
    <>
      <Nav current="events" />
      <header className="band">
        <div className="in">
          <h1 className="pagetitle">Events</h1>
          <p className="lede">{site.name} on the runway, at fashion weeks and in the community. Open an event to see its photos and videos.</p>
          {events.length === 0 && <p className="empty">No events yet.</p>}
          {events.map((e) => (
            <Link className="ecard" href={`/events/${e.slug}/`} key={e.slug}>
              <div className="pic"><img src={mediaPath(e.slug, e.cover)} alt={e.name} /></div>
              <div className="txt">
                <span className="when">{e.part} · {formatDate(e.date)}</span>
                <h2>{e.name}</h2>
                <p className="where">{e.venue}</p>
                <p className="count">{mediaCount(e.media)}</p>
                <span className="go">See the photos and videos</span>
              </div>
            </Link>
          ))}
        </div>
      </header>
      <FooterBand />
    </>
  );
}
