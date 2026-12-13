import type { Metadata } from 'next';
import RoadmapResult from './RoadmapResult';

export const metadata: Metadata = {
  title: {
    absolute: 'Your AI Visibility Roadmap | AIO Growth SEO',
  },
  description: 'Your personalized AI visibility roadmap from AIO Growth SEO.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: 'https://aiogrowthseo.com/roadmap/result',
  },
};

export default function RoadmapResultPage() {
  return <RoadmapResult />;
}
