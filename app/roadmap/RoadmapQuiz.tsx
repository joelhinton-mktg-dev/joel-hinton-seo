'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Loader2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FORMSPREE_LP_ENDPOINT, FORMSPREE_NOTIFICATION_EMAIL } from '@/data/site';
import {
  OTHER_TRADE_ID,
  ROADMAP_STORAGE_KEY,
  getSegment,
  getTrade,
  revenueBands,
  trades,
  type RevenueBandId,
  type RoadmapAnswers,
  type WebsiteAnswer,
} from '@/data/roadmap';
import { trackRoadmapEvent } from '@/lib/analytics';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
const TOTAL_STEPS = 6;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyAnswers: RoadmapAnswers = {
  firstName: '',
  email: '',
  trade: '',
  tradeOther: '',
  city: '',
  revenue: '',
  website: '',
};

const slide = {
  enter: { x: 40, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -40, opacity: 0 },
};

export default function RoadmapQuiz() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<RoadmapAnswers>(emptyAnswers);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const utmRef = useRef<Record<string, string>>({});
  const startedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) utmRef.current[key] = value;
    });
  }, []);

  const update = <K extends keyof RoadmapAnswers>(key: K, value: RoadmapAnswers[K]) => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackRoadmapEvent('quiz_start');
    }
    setError('');
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const validate = (current: RoadmapAnswers, s: number): string => {
    if (s === 0 && current.firstName.trim().length < 1) return 'What should we call you?';
    if (s === 1 && !emailPattern.test(current.email.trim())) return 'Enter a valid email address.';
    if (s === 2 && !current.trade) return 'Pick your trade, or choose Other.';
    if (s === 2 && current.trade === OTHER_TRADE_ID && !current.tradeOther.trim()) return 'Tell us your trade.';
    if (s === 3 && current.city.trim().length < 2) return 'Enter the city or area you serve.';
    if (s === 4 && !current.revenue) return 'Pick the closest range.';
    return '';
  };

  const next = (current: RoadmapAnswers = answers) => {
    const message = validate(current, step);
    if (message) {
      setError(message);
      return;
    }
    setError('');
    setStep((s) => s + 1);
  };

  const back = () => {
    setError('');
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async (website: WebsiteAnswer) => {
    const final: RoadmapAnswers = { ...answers, website };
    setAnswers(final);
    setIsSubmitting(true);

    const segment = getSegment(final);
    const trade = getTrade(final.trade);
    const revenueLabel = revenueBands.find((b) => b.id === final.revenue)?.label ?? '';

    try {
      // Formspree recipient is set per form ID in the Formspree dashboard (see FORMSPREE_NOTIFICATION_EMAIL).
      await fetch(FORMSPREE_LP_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Roadmap quiz: ${final.firstName.trim()} (${segment})`,
          name: final.firstName.trim(),
          email: final.email.trim(),
          trade: trade?.label ?? `Other: ${final.tradeOther.trim()}`,
          trade_id: final.trade,
          city: final.city.trim(),
          revenue_band: revenueLabel,
          has_website: final.website || 'not answered',
          segment,
          ...utmRef.current,
          source: 'roadmap-quiz',
          page: 'roadmap',
          timestamp: new Date().toISOString(),
          _notification_email: FORMSPREE_NOTIFICATION_EMAIL,
        }),
      });
    } catch (err) {
      // Nobody hits a wall: the roadmap still renders if the submission fails.
      console.error('Roadmap quiz submission error:', err);
    }

    trackRoadmapEvent('quiz_complete', {
      segment,
      trade: final.trade,
      revenue_band: final.revenue,
      has_website: final.website || 'not_answered',
    });

    try {
      sessionStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(final));
    } catch {
      // Private mode can block storage; the result page falls back to the quiz link.
    }
    router.push('/roadmap/result');
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      next();
    }
  };

  const choiceClass = (selected: boolean) =>
    `w-full text-left p-4 rounded-xl border-2 transition-colors font-medium ${
      selected
        ? 'border-primary bg-primary/10 text-foreground'
        : 'border-border hover:border-primary/50 text-foreground'
    }`;

  return (
    <div className="bg-card rounded-2xl p-6 md:p-8 shadow-xl border max-w-xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>
            Step {step + 1} of {TOTAL_STEPS}
          </span>
          {step === TOTAL_STEPS - 1 && <span>Optional</span>}
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.2 }}
        >
          {step === 0 && (
            <div>
              <Label htmlFor="firstName" className="text-xl font-bold block mb-2">
                First, what is your first name?
              </Label>
              <p className="text-muted-foreground mb-4">We put it on your roadmap.</p>
              <Input
                id="firstName"
                autoComplete="given-name"
                autoFocus
                value={answers.firstName}
                onChange={(e) => update('firstName', e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="First name"
                className="h-12 text-base"
              />
            </div>
          )}

          {step === 1 && (
            <div>
              <Label htmlFor="email" className="text-xl font-bold block mb-2">
                What is your business email, {answers.firstName.trim()}?
              </Label>
              <p className="text-muted-foreground mb-4">We use it to follow up on your roadmap. No spam.</p>
              <Input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoFocus
                value={answers.email}
                onChange={(e) => update('email', e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="you@yourbusiness.com"
                className="h-12 text-base"
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <Label htmlFor="trade" className="text-xl font-bold block mb-2">
                What is your trade?
              </Label>
              <p className="text-muted-foreground mb-4">Your roadmap is built for your trade.</p>
              <select
                id="trade"
                value={answers.trade}
                onChange={(e) => update('trade', e.target.value)}
                className="w-full h-12 rounded-md border border-input bg-background px-3 text-base"
              >
                <option value="" disabled>
                  Choose your trade
                </option>
                {trades.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
                <option value={OTHER_TRADE_ID}>Other</option>
              </select>
              {answers.trade === OTHER_TRADE_ID && (
                <Input
                  aria-label="Your trade"
                  autoFocus
                  value={answers.tradeOther}
                  onChange={(e) => update('tradeOther', e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="What do you do?"
                  className="h-12 text-base mt-3"
                />
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <Label htmlFor="city" className="text-xl font-bold block mb-2">
                What city or area do you serve?
              </Label>
              <p className="text-muted-foreground mb-4">
                The AI engines answer local questions city by city.
              </p>
              <Input
                id="city"
                autoComplete="address-level2"
                autoFocus
                value={answers.city}
                onChange={(e) => update('city', e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="e.g. Daytona Beach, FL"
                className="h-12 text-base"
              />
            </div>
          )}

          {step === 4 && (
            <div>
              <p className="text-xl font-bold mb-2">About how much does the business bring in each month?</p>
              <p className="text-muted-foreground mb-4">
                This sets the right next step on your roadmap. A rough range is fine.
              </p>
              <div className="space-y-3" role="radiogroup" aria-label="Monthly revenue">
                {revenueBands.map((band) => (
                  <button
                    key={band.id}
                    type="button"
                    role="radio"
                    aria-checked={answers.revenue === band.id}
                    className={choiceClass(answers.revenue === band.id)}
                    onClick={() => {
                      const updated = { ...answers, revenue: band.id as RevenueBandId };
                      update('revenue', band.id);
                      next(updated);
                    }}
                  >
                    {band.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <p className="text-xl font-bold mb-2">Do you have a website?</p>
              <p className="text-muted-foreground mb-4">Optional. It changes which fixes come first.</p>
              <div className="grid grid-cols-2 gap-3">
                {(['yes', 'no'] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    disabled={isSubmitting}
                    className={choiceClass(answers.website === value)}
                    onClick={() => submit(value)}
                  >
                    {value === 'yes' ? 'Yes' : 'No'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => submit('')}
                className="w-full mt-4 text-sm text-muted-foreground underline underline-offset-4"
              >
                Skip and build my roadmap
              </button>
              {isSubmitting && (
                <p className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" /> Building your roadmap...
                </p>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {error && (
        <p role="alert" className="text-destructive text-sm mt-3">
          {error}
        </p>
      )}

      {step < 4 && (
        <div className="flex gap-3 mt-6">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={back} className="flex-1 h-12">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          )}
          <Button type="button" onClick={() => next()} className="flex-1 h-12">
            Next <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}
      {step >= 4 && !isSubmitting && (
        <Button type="button" variant="outline" onClick={back} className="w-full h-12 mt-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
      )}

      <div className="mt-6 pt-4 border-t flex items-center justify-center gap-6 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Lock className="w-4 h-4" /> Private
        </span>
        <span className="flex items-center gap-1">
          <Check className="w-4 h-4" /> Takes about a minute
        </span>
      </div>
    </div>
  );
}
