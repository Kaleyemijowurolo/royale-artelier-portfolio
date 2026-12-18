import { site } from '@/lib/site';

// The slim footer used on the events pages.
export default function FooterBand() {
  return (
    <section className="band dark footband">
      <div className="in">
        <footer className="foot">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span><a href="/#contact">Contact</a> · <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener">@{site.instagram}</a></span>
        </footer>
      </div>
    </section>
  );
}
