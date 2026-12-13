'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle2, MessageSquare, Play, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  BOOKING_URL,
  ROADMAP_STORAGE_KEY,
  YOUTUBE_VIDEO_ID,
  buildRoadmap,
  vclProof,
  type Roadmap,
  type RoadmapAnswers,
} from '@/data/roadmap';
import { trackRoadmapEvent } from '@/lib/analytics';

/**
 * Answers come from sessionStorage (written by the quiz). Query params are a fallback
 * for QA and future email links: ?trade=&city=&revenue=&website= (no name or email in URLs).
 */
function readAnswers(): RoadmapAnswers | null {
  try {
    const stored = sessionStorage.getItem(ROADMAP_STORAGE_KEY);
    if (stored) return JSON.parse(stored) as RoadmapAnswers;
  } catch {
    // fall through to query params
  }
  const params = new URLSearchParams(window.location.search);
  const trade = params.get('trade');
  if (!trade) return null;
  return {
    firstName: '',
    email: '',
    trade,
    tradeOther: params.get('other') ?? '',
    city: params.get('city') ?? '',
    revenue: (params.get('revenue') ?? '') as RoadmapAnswers['revenue'],
    website: (params.get('website') ?? '') as RoadmapAnswers['website'],
  };
}

function BookingButton({ location }: { location: string }) {
  if (!BOOKING_URL) {
    return (
      <Button size="lg" disabled className="h-12 px-8 text-base">
        <Calendar className="w-5 h-5 mr-2" /> Booking opens soon
      </Button>
    );
  }
  return (
    <Button asChild size="lg" className="h-12 px-8 text-base">
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackRoadmapEvent('booking_click', { cta_location: location })}
      >
        <Calendar className="w-5 h-5 mr-2" /> Book your Gap Analysis call
      </a>
    </Button>
  );
}

function VslEmbed() {
  const [playing, setPlaying] = useState(false);
  if (!YOUTUBE_VIDEO_ID) return null;

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-xl">
      {playing ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
          title="How AI engines decide who to recommend"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="absolute inset-0 w-full h-full group"
          onClick={() => {
            trackRoadmapEvent('video_play', { video_id: YOUTUBE_VIDEO_ID });
            setPlaying(true);
          }}
          aria-label="Play video"
        >
          <img
            src={`https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`}
            alt=""
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
              <Play className="w-9 h-9 ml-1" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

function QualifiedNextStep({ roadmap }: { roadmap: Roadmap }) {
  return (
    <section className="py-12 md:py-16 bg-muted/40">
      <div className="container mx-auto px-4 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">Your next step</p>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          See what the engines say about your business, live
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          This roadmap covers {roadmap.tradePhrase} in {roadmap.city} in general. On the
          Gap Analysis call, Joel runs your actual business through ChatGPT, Perplexity, and Google AI
          Overviews while you watch, then walks you through the ranked fix list. If the engines
          already name you, he will tell you that too and you owe nothing.
        </p>

        {YOUTUBE_VIDEO_ID && (
          <div className="mb-8">
            <p className="font-semibold mb-3">Watch this before you book:</p>
            <VslEmbed />
          </div>
        )}

        <div className="rounded-xl border bg-card p-6 mb-8">
          <p className="font-semibold mb-1">What this looks like in practice</p>
          <p className="text-muted-foreground mb-4">{vclProof.summary}</p>
          <ul className="space-y-2">
            {vclProof.points.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-4">
            The same work that used to take 10-20 retainer hours a month now takes our agents about
            30 minutes a week. You approve the fix list. The system does the work.
          </p>
        </div>

        <div className="text-center">
          <BookingButton location="qualified_next_step" />
        </div>
      </div>
    </section>
  );
}

function ValueNextStep({ roadmap }: { roadmap: Roadmap }) {
  return (
    <section className="py-12 md:py-16 bg-muted/40">
      <div className="container mx-auto px-4 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">Your next step</p>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Start with fix number one</h2>
        <p className="text-lg text-muted-foreground mb-6">
          Everything on this roadmap is something you can do yourself. Before you start, run your own
          check: ask ChatGPT, Perplexity, and Google the questions above for {roadmap.city} and write
          down who they name. Then work the list in order and ask again in a few weeks.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 mb-6">
          <Link
            href="/blog"
            className="rounded-xl border bg-card p-5 hover:border-primary transition-colors"
          >
            <p className="font-semibold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" /> Read the blog
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              New posts on getting named by AI engines, written for local service businesses.
            </p>
          </Link>
          <Link
            href="/guides"
            className="rounded-xl border bg-card p-5 hover:border-primary transition-colors"
          >
            <p className="font-semibold flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" /> Work through the guides
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Step by step walkthroughs for the fixes on your roadmap.
            </p>
          </Link>
        </div>
        <p className="text-muted-foreground">
          We are also opening a DIY course that teaches this exact system with nothing held back. It
          is not open for enrollment yet. We will let you know when it is.
        </p>
      </div>
    </section>
  );
}

export default function RoadmapResult() {
  const [answers, setAnswers] = useState<RoadmapAnswers | null | undefined>(undefined);
  const trackedRef = useRef(false);

  useEffect(() => {
    setAnswers(readAnswers());
  }, []);

  const roadmap = answers ? buildRoadmap(answers) : null;

  useEffect(() => {
    if (!roadmap || trackedRef.current) return;
    trackedRef.current = true;
    trackRoadmapEvent('segment_shown', { segment: roadmap.segment, trade: answers?.trade ?? '' });
  }, [roadmap, answers]);

  if (answers === undefined) {
    return <div className="min-h-[60vh]" />;
  }

  if (!roadmap) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-xl text-center">
          <h1 className="text-3xl font-bold mb-4">Let us build your roadmap first</h1>
          <p className="text-muted-foreground mb-6">
            Your roadmap is built from a few quick answers about your trade and city.
          </p>
          <Button asChild size="lg">
            <Link href="/roadmap">
              Build my roadmap <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    );
  }

  const name = answers?.firstName.trim();

  return (
    <div className="bg-background" data-segment={roadmap.segment}>
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
            AI Visibility Roadmap
          </p>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            {name ? `${name}, here is your roadmap` : 'Here is your roadmap'}
          </h1>
          <p className="text-lg text-muted-foreground">
            For {roadmap.tradePhrase} in {roadmap.city}. Built from your answers and what
            we see the AI engines read for your trade. The live check of your actual business is a
            separate step.
          </p>
        </div>
      </section>

      <section className="pb-12">
        <div className="container mx-auto px-4 max-w-3xl space-y-10">
          <div>
            <h2 className="text-2xl font-bold mb-3">1. The questions your buyers are asking</h2>
            <p className="text-muted-foreground mb-4">
              People in {roadmap.city} ask ChatGPT, Perplexity, and Google questions like these. The
              engine answers with a few names. The goal is for one of them to be yours.
            </p>
            <ul className="space-y-2">
              {roadmap.buyerQuestions.map((q) => (
                <li key={q} className="rounded-lg border bg-card px-4 py-3 font-medium">
                  &ldquo;{q}&rdquo;
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3">
              2. What the engines read for {roadmap.tradePhrase} in {roadmap.city}
            </h2>
            <p className="text-muted-foreground mb-4">
              The engines do not rank websites the way Google used to. They read whatever describes a
              business most clearly and repeat it. For your trade, that is usually:
            </p>
            <ul className="space-y-3">
              {roadmap.engineSources.map((source) => (
                <li key={source} className="flex items-start gap-3">
                  <Search className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>{source}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-3">3. The fixes that matter most</h2>
            <p className="text-muted-foreground mb-4">In order. Do the first one first.</p>
            <ol className="space-y-4">
              {roadmap.fixes.map((fix, i) => (
                <li key={fix.title} className="rounded-xl border bg-card p-5">
                  <p className="font-semibold mb-1">
                    <span className="text-primary mr-2">{i + 1}.</span>
                    {fix.title}
                  </p>
                  <p className="text-muted-foreground">{fix.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {roadmap.segment === 'qualified' ? (
        <QualifiedNextStep roadmap={roadmap} />
      ) : (
        <ValueNextStep roadmap={roadmap} />
      )}
    </div>
  );
}
