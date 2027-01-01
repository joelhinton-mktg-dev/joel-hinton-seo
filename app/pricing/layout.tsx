import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'SEO Pricing — Simple, Transparent, No Lock-Ins',
    template: '%s | AIO Growth SEO',
  },
  description: 'A one-time install, optional monthly guidance, and a done-for-you option. No surprise invoices. See exactly what you get and what it costs.',
  alternates: {
    canonical: 'https://aiogrowthseo.com/pricing',
  },
  openGraph: {
    title: 'SEO Pricing — Simple, Transparent, No Lock-Ins',
    description: 'A one-time install, optional monthly guidance, and a done-for-you option. No surprise invoices. See exactly what you get and what it costs.',
    url: 'https://aiogrowthseo.com/pricing',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
