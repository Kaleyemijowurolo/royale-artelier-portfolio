// A photo that opens in the viewer when clicked (see PhotoGallery).
export default function PhotoButton({ src, alt, width = 1200, height = 1800, lazy = true }) {
  return (
    <button type="button" data-src={src} aria-label={`View larger: ${alt}`}>
      <img src={src} alt={alt} width={width} height={height} loading={lazy ? 'lazy' : undefined} />
    </button>
  );
}
