import { Bodoni_Moda, Jost } from 'next/font/google';
import { site } from '@/lib/site';
import './globals.css';

const serif = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--serif', display: 'swap' });
const sans = Jost({ subsets: ['latin'], variable: '--sans', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: `${site.name}: contemporary fashion by Nigerian-born designer ${site.designer}. ${site.motto}`,
  twitter: { card: 'summary_large_image' },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
