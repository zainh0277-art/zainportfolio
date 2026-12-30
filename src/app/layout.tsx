import type { Metadata, Viewport } from 'next';
import './globals.css';
import { person } from '@/data/site';
import { siteDescription, siteTitle, siteUrl } from '@/lib/site';

export const viewport: Viewport = { themeColor: '#2348ad' };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: '/' },
  verification: { google: 'U0BFkYiNYrbn4TUABVqfP0Fej1cthlgtL4IbyOpaYRI' },
  authors: [{ name: person.name }],
  robots: { index: true, follow: true },
  openGraph: {
    title: siteTitle, description: siteDescription, url: siteUrl, siteName: person.name, type: 'website', locale: 'en_US',
    images: [{ url: '/social-preview.png', width: 1200, height: 630, alt: 'Zain Hassan, aspiring financial analyst. I turn company numbers into answers.' }],
  },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription, images: ['/social-preview.png'] },
};

const schema = {
  '@context': 'https://schema.org', '@type': 'ProfilePage', url: siteUrl,
  mainEntity: {
    '@type': 'Person', '@id': `${siteUrl}/#zain-hassan`, name: person.name, url: siteUrl, description: siteDescription,
    image: `${siteUrl}/zain-hassan.jpg`, sameAs: [person.github, person.linkedin],
    knowsAbout: ['Financial analysis', 'Power BI', 'SQL', 'Python', 'Excel'],
    affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Engineering and Technology, Lahore' },
    homeLocation: { '@type': 'Place', name: 'Lahore, Pakistan' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main-content" className="skip">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        {children}
      </body>
    </html>
  );
}
