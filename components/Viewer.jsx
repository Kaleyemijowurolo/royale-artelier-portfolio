'use client';

import { useEffect, useRef } from 'react';

// Full-screen viewer for photos and videos.
// items: [{ type: 'photo' | 'video', src, poster?, alt, caption }]
// index: the item shown, or null when closed.
export default function Viewer({ items, index, setIndex, label = 'Photo viewer' }) {
  const ref = useRef(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      try { dialog.showModal(); } catch { dialog.setAttribute('open', ''); }
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => setIndex(null);
  const go = (step) => setIndex((i) => (i + step + items.length) % items.length);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={close}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      onClick={(e) => {
        const t = e.target;
        if (t === e.currentTarget || t.classList.contains('lb') || t.classList.contains('stage')) close();
      }}
    >
      <div className="lb">
        <div className="lbtop">
          <span>{item && `${item.caption} · ${index + 1} of ${items.length}`}</span>
          <button type="button" onClick={close}>Close</button>
        </div>
        <div className="stage">
          {item && (item.type === 'video'
            ? <video key={item.src} src={item.src} poster={item.poster} controls autoPlay playsInline preload="metadata" />
            : <img key={item.src} src={item.src} alt={item.alt} />)}
        </div>
        <div className="lbnav">
          <button type="button" aria-label="Previous" onClick={() => go(-1)}>←</button>
          <button type="button" aria-label="Next" onClick={() => go(1)}>→</button>
        </div>
      </div>
    </dialog>
  );
}
