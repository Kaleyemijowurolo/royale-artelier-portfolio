'use client';

import { useState } from 'react';
import Viewer from './Viewer';
import { duration, mediaPath } from '@/lib/format';

const filters = [['all', 'All'], ['photo', 'Photos'], ['video', 'Videos']];

// The photo and video grid on an event page, with filters and the viewer.
export default function EventGallery({ event }) {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);
  const shown = event.media.filter((m) => filter === 'all' || m.type === filter);
  const items = shown.map((m) => ({
    type: m.type,
    src: mediaPath(event.slug, m.file),
    poster: m.poster && mediaPath(event.slug, m.poster),
    alt: m.alt,
    caption: m.alt,
  }));

  return (
    <>
      <div className="tabs" role="group" aria-label="Show">
        {filters.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
        ))}
      </div>
      <div className="grid">
        {shown.map((m, i) => (
          <button
            key={m.file}
            type="button"
            className="tile"
            aria-label={`${m.type === 'video' ? 'Play video' : 'View photo'}: ${m.alt}`}
            onClick={() => setIndex(i)}
          >
            <img src={mediaPath(event.slug, m.type === 'video' ? m.poster : m.file)} alt={m.alt} loading="lazy" />
            {m.type === 'video' && (
              <span className="badge">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                {duration(m.seconds)}
              </span>
            )}
          </button>
        ))}
      </div>
      <Viewer items={items} index={index} setIndex={setIndex} label="Photo and video viewer" />
    </>
  );
}
