import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Local SEO System — One-Time Install',
  description:
    'AI-powered local SEO system with human QA on every piece. A one-time install you own, with optional monthly guidance. Limited to 5 clients.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: 'https://aiogrowthseo.com/lp/local-seo-offer',
  },
  openGraph: {
    title: 'Local SEO System — One-Time Install',
    description:
      'AI-powered local SEO system with human QA on every piece. A one-time install you own, with optional monthly guidance. Limited to 5 clients.',
    images: ['/og/local-seo-offer.png'],
  },
};

export default function LocalSEOOfferLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
