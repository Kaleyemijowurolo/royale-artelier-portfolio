'use client';

import { useState } from 'react';
import Viewer from './Viewer';

// Wraps the home page: any PhotoButton inside opens the viewer, which then
// steps through every collection photo in page order.
export default function PhotoGallery({ photos, children }) {
  const [index, setIndex] = useState(null);
  return (
    <div
      onClick={(e) => {
        const button = e.target.closest('button[data-src]');
        if (!button) return;
        const i = photos.findIndex((p) => p.src === button.dataset.src);
        if (i >= 0) setIndex(i);
      }}
    >
      {children}
      <Viewer items={photos} index={index} setIndex={setIndex} />
    </div>
  );
}
