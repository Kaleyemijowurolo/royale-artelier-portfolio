'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { collections } from '@/data/collections';

const sections = [
  ...collections.map((c) => ({ id: c.id, label: c.menu })),
  { href: '/events/', label: 'Events' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

// The sticky top menu. On the home page the links jump to sections and the
// section in view is highlighted; on other pages they lead back to the home page.
export default function Nav({ home = false, current }) {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [inView, setInView] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!home) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setInView(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => s.id && document.getElementById(s.id) && observer.observe(document.getElementById(s.id)));
    return () => observer.disconnect();
  }, [home]);

  // Keep the highlighted link visible in the menu row on phones. This moves the
  // row only, not the page, so it never interrupts the page's own scrolling.
  useEffect(() => {
    const row = navRef.current?.querySelector('div');
    const link = row?.querySelector('a.on');
    if (!link) return;
    if (link.offsetLeft < row.scrollLeft || link.offsetLeft + link.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollLeft = link.offsetLeft - 16;
    }
  }, [inView]);

  return (
    <nav ref={navRef} className={`top${scrolled ? ' sc' : ''}`} aria-label="Main">
      <a className="mark" href={home ? '#top' : '/'}>Royale Artelier</a>
      <div>
        {sections.map((s) => {
          if (s.href) {
            const on = current === 'events';
            return <Link key={s.href} href={s.href} className={on ? 'on' : undefined} aria-current={on ? 'page' : undefined}>{s.label}</Link>;
          }
          const on = home && inView === s.id;
          return <a key={s.id} href={home ? `#${s.id}` : `/#${s.id}`} className={on ? 'on' : undefined}>{s.label}</a>;
        })}
      </div>
    </nav>
  );
}
