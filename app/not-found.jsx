import Nav from '@/components/Nav';
import FooterBand from '@/components/FooterBand';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="band">
        <div className="in">
          <h1 className="pagetitle">Page not found</h1>
          <p className="lede">This page has moved or no longer exists. <a href="/">Back to the home page</a>.</p>
        </div>
      </main>
      <FooterBand />
    </>
  );
}
