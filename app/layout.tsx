import type { Metadata } from 'next';
import './globals.css';
import { loadContent } from './lib/content';
import { announcementActive } from './components/announcement';

// Content is edited from /admin, so pages are rendered per
// request. Saving in the admin shows up on the next page load — no redeploy.
export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await loadContent();
  const name = content['site.name']?.trim() || 'Jeff’s Seafood';
  const title = `${name} | Saint Albans, Vermont`;
  const description = content['site.seo_description'];
  const social = description;
  const shareImage = '/jeffs-seafood-share.png';

  return {
    metadataBase: new URL('https://jeff-seafood.vercel.app'),
    title,
    description,
    icons: { icon: '/favicon.png' },
    openGraph: {
      title,
      description: social,
      type: 'website',
      images: [{ url: shareImage, width: 1200, height: 630, alt: `${name} — Saint Albans, Vermont` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: social,
      images: [shareImage],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await loadContent();

  return (
    <html lang="en">
      <body data-announce={announcementActive(content) ? 'on' : undefined}>{children}</body>
    </html>
  );
}
