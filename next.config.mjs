/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build plain HTML files into out/ so Netlify can serve them with no server.
  output: 'export',
  // Keep the existing addresses: /events/ and /events/<slug>/.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
