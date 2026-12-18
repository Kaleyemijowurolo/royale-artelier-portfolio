// '2026-06-06' -> '6 June 2026'. A date given as just a year is shown as it is.
export function formatDate(date) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date)) return date;
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

export function duration(seconds) {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// '15 photos · 1 video'
export function mediaCount(media) {
  const photos = media.filter((m) => m.type === 'photo').length;
  const videos = media.length - photos;
  return [photos && plural(photos, 'photo'), videos && plural(videos, 'video')].filter(Boolean).join(' · ');
}

export const mediaPath = (slug, file) => `/events/${slug}/media/${file}`;
