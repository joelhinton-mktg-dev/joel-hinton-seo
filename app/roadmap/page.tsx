import type { Metadata } from 'next';
import RoadmapQuiz from './RoadmapQuiz';

export const metadata: Metadata = {
  title: {
    absolute: 'Your AI Visibility Roadmap | AIO Growth SEO',
  },
  description:
    'Answer a few quick questions and get an AI visibility roadmap for your trade and city: what ChatGPT, Perplexity, and Google AI read, and the fixes that matter most.',
  alternates: {
    canonical: 'https://aiogrowthseo.com/roadmap',
  },
  openGraph: {
    title: 'Your AI Visibility Roadmap',
    description:
      'What the AI engines read when someone asks who to hire for your trade in your city, and the fixes that matter most.',
    type: 'website',
    url: 'https://aiogrowthseo.com/roadmap',
  },
};

export default function RoadmapPage() {
  return (
    <div className="bg-background">
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
              AI Visibility Roadmap
            </p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              When someone asks ChatGPT who to hire, does it name you?
            </h1>
            <p className="text-lg text-muted-foreground">
              Answer a few quick questions and we build your roadmap: what the AI engines read for
              your trade in your city, and the fixes that matter most.
            </p>
          </div>
          <RoadmapQuiz />
        </div>
      </section>
    </div>
  );
}
