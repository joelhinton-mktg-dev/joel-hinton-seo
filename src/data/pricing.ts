/**
 * LIVE pricing source of truth. All pages import from here.
 * Do not hardcode prices elsewhere. Notion points here, not the reverse.
 *
 * Current public offers:
 * - GEO (standalone): The Answer Engine, $2,500 build + $1,500/mo
 * - SEO / Local SEO monthly: Growth $500/mo, Authority $1,000/mo, Domination $1,500-$2,500/mo
 * - Local SEO Foundation setup: Single $1,500 / Multi $2,500 / Regional $5,000
 * - customToolsOffer: leave as-is until Joel confirms the live number
 */
export const setupTiers = [
  {
    name: 'Single-Location',
    price: '$1,500',
    description:
      'We make your existing site technically sound, run a full gap analysis plus market, keyword, and AI-prompt research, and build your topical map and execution roadmap — then add up to 10 new service-area and service pages (any mix). You own all of it.',
    serviceLabel: 'Single-Location Foundation - $1,500',
  },
  {
    name: 'Multi-Location',
    price: '$2,500',
    description:
      'Everything in Single-Location, built across 2–5 locations / Google Business Profiles, with programmatic location and service pages for every market. You own all of it.',
    serviceLabel: 'Multi-Location Foundation - $2,500',
  },
  {
    name: 'Regional',
    price: '$5,000',
    description:
      'For 6+ locations or multiple markets — a heavy programmatic build to own search across your entire region. You own all of it.',
    serviceLabel: 'Regional Foundation - $5,000',
  },
] as const;

export const monthlyTiers = [
  {
    name: 'Growth',
    price: '$500/mo',
    features: [
      '4–6 articles',
      '2–3 backlinks',
      '4 Google Business Profile posts',
      'Monitoring',
    ],
    serviceLabel: 'Growth - $500/mo',
  },
  {
    name: 'Authority',
    price: '$1,000/mo',
    features: [
      '6–8 articles',
      '3–6 backlinks',
      'Strategic link building',
    ],
    serviceLabel: 'Authority - $1,000/mo',
    highlighted: true,
  },
  {
    name: 'Domination',
    price: '$1,500-$2,500/mo',
    features: [
      'Complete SEO + GEO plan',
      '10+ articles',
      '5+ backlinks',
      'Organic Reddit growth',
      'Review acquisition',
      'Full AI-search optimization',
    ],
    serviceLabel: 'Domination - $1,500-$2,500/mo',
    note: 'Includes baseline GEO/AEO. For a dedicated GEO build see The Answer Engine.',
    noteHref: '/services/geo-optimization',
  },
] as const;

export const multiLocationMonthlyNote =
  'More than 3 locations or Google Business Profiles? Monthly starts at $1,000.';

/** Flat SEO Foundation — used on /seo-services only (not location-tiered). */
export const seoFoundation = {
  price: '$1,500',
  serviceLabel: 'SEO Foundation - $1,500',
  features: [
    'Technical audit',
    'Gap analysis',
    'Keyword + AI-prompt research',
    'Topical map + roadmap',
    'On-page optimization',
    'Schema implementation',
    'Develop up to 10 additional pages',
  ],
} as const;

/** Monthly ladder for /seo-services — no location or GBP language. */
export const seoMonthlyTiers = [
  {
    name: 'Growth',
    price: '$500/mo',
    features: ['4–6 articles', '2–3 backlinks', 'Monitoring'],
    serviceLabel: 'Growth - $500/mo',
  },
  {
    name: 'Authority',
    price: '$1,000/mo',
    features: ['6–8 articles', '3–6 backlinks', 'Strategic link building'],
    serviceLabel: 'Authority - $1,000/mo',
    highlighted: true,
  },
  {
    name: 'Domination',
    price: '$1,500-$2,500/mo',
    features: [
      'Complete SEO + GEO plan',
      '10+ articles',
      '5+ backlinks',
      'Organic Reddit growth',
      'Review acquisition',
      'Full AI-search optimization',
    ],
    serviceLabel: 'Domination - $1,500-$2,500/mo',
    note: 'Includes baseline GEO/AEO. For a dedicated GEO build see The Answer Engine.',
    noteHref: '/services/geo-optimization',
  },
] as const;

/** Agentic SEO Site — /services/agentic-seo flagship offer. */
export const agenticOffer = {
  cardTitle: 'Agentic SEO Site',
  cardSubtitle: 'A website that improves itself',
  cardDescription:
    'An AI-ready site rebuild with a self-improving engine that reads search, funnel, and AI-visibility data — and gets better every cycle.',
  cardPrice: 'From $2,500 setup + $500/mo',
  setup: 'Setup $2,500–$5,000 (scoped by site size)',
  smbEntry: 'SMB entry point: $2,500 setup + Lite engine at $500/mo',
  ownership:
    'You own the site forever. Leave anytime and we hand over everything — you keep the website; you only lose the agentic engine layer.',
  serviceLabel: 'Agentic SEO Site - Custom Quote',
  canonicalPath: '/services/agentic-seo',
  setupDeliverables: [
    'Full rebuild on a modern headless CMS stack — fast, structured, crawlable by Google and AI agents alike',
    'llms.txt and structured data on every page type that matters',
    'Internal-linking architecture built for topical authority',
    'An agentic browsing audit — we test how AI agents see and navigate your site',
  ],
  engineDeliverables: [
    'Connections to Search Console, analytics, funnel events, and AI-visibility tracking',
    'Continuous cycle: read → propose → human QA → deploy → measure',
    'Human review of every change before it ships — no autopilot rewrites',
    'Weekly intelligence brief showing what changed and why',
  ],
  engineCycle: [
    { step: 'Read', detail: 'Pull search performance, funnel behavior, and AI-visibility data from your live site.' },
    { step: 'Propose', detail: 'Identify gaps and rank what to fix next, based on evidence rather than a guess in a strategy deck.' },
    { step: 'Human QA', detail: 'Every change gets reviewed before it ships. No autopilot rewrites, ever.' },
    { step: 'Deploy', detail: 'Push approved updates to content, structure, and entity signals.' },
    { step: 'Measure', detail: 'Track what moved, send a weekly intelligence brief, and feed the results into the next cycle.' },
  ],
} as const;

/** Agentic engine monthly ladder — SMB tiers, cadence-differentiated. */
export const agenticEngineTiers = [
  {
    name: 'Lite',
    price: '$500/mo',
    cadence: 'Monthly cycle — data review and prioritized recommendations',
    serviceLabel: 'Agentic Engine - Lite - $500/mo',
  },
  {
    name: 'Standard',
    price: '$1,000/mo',
    cadence: 'Bi-weekly cycle — read, propose, human QA, deploy, and measure',
    serviceLabel: 'Agentic Engine - Standard - $1,000/mo',
    highlighted: true,
  },
  {
    name: 'Full',
    price: '$1,500/mo',
    cadence: 'Weekly cycle — full read → propose → QA → deploy → measure loop',
    serviceLabel: 'Agentic Engine - Full - $1,500/mo',
  },
] as const;

/** FAQs for /services/agentic-seo — used as on-page copy and FAQPage JSON-LD. */
export const agenticFaqs = [
  {
    question: 'What do AI SEO services include?',
    answer:
      'Ours include a full AI-ready site rebuild (headless CMS, structured data, llms.txt, internal-linking architecture), connections to your search and funnel data sources, an agentic improvement engine that proposes and ships changes on a weekly to monthly cycle, human review of every change, and a weekly intelligence brief reporting what changed and what it did.',
  },
  {
    question: 'Does AI SEO replace traditional SEO?',
    answer:
      "No. It runs on top of it. Title tags, site speed, internal links, and content quality still decide rankings — AI changes how fast you can find problems and fix them, and adds a second battleground: AI-generated answers. Our local SEO and core SEO plans handle the foundations if that's where you need to start.",
  },
  {
    question: 'Do you use AI to write content?',
    answer:
      "Yes — and a human reviews every word before it ships. The engine drafts from your actual data: real queries people use to find you, real gaps in your funnel. What we don't do is bulk-publish unreviewed AI text. That's the fastest way to lose the trust of both Google and your customers.",
  },
  {
    question: 'How long until AI SEO shows results?',
    answer:
      'Structural improvements (crawlability, structured data, AI-agent readability) land immediately. Ranking movement typically shows in 4–12 weeks depending on your market and starting point. AI-answer citations can move faster — AI systems refresh their sources more often than Google refreshes rankings.',
  },
  {
    question: 'How much do AI SEO services cost?',
    answer:
      `With us: ${agenticOffer.setup} plus ${agenticEngineTiers[0].price} to ${agenticEngineTiers[2].price}, scoped by cycle frequency. Full breakdown on our pricing page. Industry-wide, agencies charge anywhere from $1,000 to $10,000+ monthly, usually without telling you until the sales call.`,
  },
  {
    question: 'What happens if I cancel?',
    answer:
      "You keep the website. It's yours — the rebuild, the content, the structure, everything. You only lose the engine layer that keeps improving it. The site doesn't break; it just stops getting smarter.",
  },
] as const;

/** Funnel Sprint — MintCRO / local-lead-generation offer framing. */
export const funnelSprintOffer = {
  name: 'Funnel Sprint',
  sprintPrice: '$5,000',
  sprintIncludes: 'includes the build, management, and a managed testing budget',
  guarantee: 'We keep testing until we hit your target conversion rate.',
  ongoingTiers: [
    { price: '$500/mo', adSpend: 'up to $10k ad spend' },
    { price: '$1,000/mo', adSpend: 'up to $20k ad spend' },
  ],
  diyVideoHref: '[YouTube link — pending]',
  href: '/services/local-lead-generation',
  serviceLabel: 'Funnel Sprint - $5,000',
} as const;

/**
 * LIVE GEO public price. Single current offer. Do not reintroduce
 * Growth / Authority / Domination on any GEO surface.
 * Site, PRs, and content should read this object, not Notion.
 */
export const geoOffer = {
  name: 'GEO Optimization',
  offerName: 'The Answer Engine',
  description:
    'The current GEO offer is The Answer Engine: $2,500 to build plus $1,500 a month, 90 days then month to month, with a 90-day AI citation guarantee.',
  href: '/services/geo-optimization',
  costPageHref: '/blog/what-generative-engine-optimization-costs-local-business',
  headline: 'The Answer Engine',
  subhead:
    'One flagship GEO offer. A one-time $2,500 build plus $1,500 a month. The first 90 days are the commitment, then it runs month to month, with a 90-day AI citation guarantee.',
  price: '$2,500 build + $1,500/mo',
  build: '$2,500',
  monthly: '$1,500/mo',
  term: '90 days, then month to month',
  guarantee: '90-day AI citation guarantee',
  features: [
    'Schema, entity mapping, and AI-prompt research',
    'Answer-focused content and Google Business Profile work',
    'AI-citation building and tracking',
    'Monthly measurement on a fixed local prompt set',
  ],
  serviceLabel: 'The Answer Engine - $2,500 build + $1,500/mo',
} as const;

/** E-commerce SEO — monthly tiers only (no separate setup SKU). */
export const ecommerceMonthlyTiers = [
  {
    name: 'Starter',
    badge: 'Starter',
    subtitle: 'Small Store',
    price: '$1,500/mo',
    description: 'Up to 100 products',
    features: [
      'Technical SEO audit & fixes',
      'Product page optimization',
      '2 blog articles/month',
      'Monthly reporting',
    ],
    serviceLabel: 'E-commerce Starter - $1,500/mo',
  },
  {
    name: 'Growth',
    badge: 'Most Popular',
    subtitle: 'Growth Store',
    price: '$3,000/mo',
    description: 'Up to 500 products',
    features: [
      'Everything in Starter',
      'Conversion rate optimization',
      '8 articles/month',
      'Link building campaign',
      'A/B testing support',
    ],
    serviceLabel: 'E-commerce Growth - $3,000/mo',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    badge: 'Enterprise',
    subtitle: 'Large Store',
    price: 'Custom',
    description: '500+ products',
    features: [
      'Unlimited products',
      'Multi-marketplace optimization',
      'Dedicated SEO specialist',
      'Custom reporting dashboard',
      'Priority support',
    ],
    serviceLabel: 'E-commerce Enterprise',
  },
] as const;

/** Custom tools — project-scoped; quote on discovery. */
export const customToolsOffer = {
  name: 'Custom Tools & Automation',
  description:
    'Custom marketing tools, dashboards, and workflow automation built for your business — you own the code and data.',
  href: '/services/custom-tools-automation',
  projectRange:
    'Projects typically range from $5,000 for focused single-purpose tools to $25,000+ for comprehensive systems — scoped on the discovery call.',
  comparisonNote:
    'A $15,000 custom tool you own forever vs. $500–1,500/month in SaaS that adds up to $18,000+ in year one.',
  maintenanceNote:
    'Optional ongoing maintenance available — no vendor lock-in on what we build for you.',
  serviceLabel: 'Custom Tools - Discovery Call',
} as const;

/** Recommended package combinations for /pricing. */
export const pricingBundles = [
  {
    name: 'Local Business Starter',
    total: '$1,500 setup + $500/mo',
    services: ['Single-Location Foundation ($1,500)', 'Growth ($500/mo)'],
    description: 'Perfect for local service businesses ready to dominate their market',
    savings: 'Complete local foundation',
    serviceLabel: 'Local Business Starter Package',
  },
  {
    name: 'Growth Marketing System',
    total: '$3,000 setup + $1,500/mo',
    services: [
      'SEO Foundation ($1,500)',
      'Single-Location Local ($1,500)',
      'SEO Growth ($500/mo)',
      'Local Authority ($1,000/mo)',
    ],
    description: 'Dominate traditional search with SEO + local momentum',
    savings: 'Most comprehensive organic coverage',
    popular: true,
    serviceLabel: 'Growth Marketing System Package',
  },
  {
    name: 'Agentic + Local',
    total: '$4,000 setup + $1,000/mo',
    services: [
      'Agentic SMB rebuild ($2,500)',
      'Single-Location Local ($1,500)',
      'Agentic Lite + Local Growth ($1,000/mo combined)',
    ],
    description: 'Self-improving site plus local map-pack foundation',
    savings: 'Flagship site + local visibility',
    serviceLabel: 'Agentic + Local Package',
  },
] as const;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Year-one ROI comparison for /pricing. Amounts in USD (integers). */
export const roiComparison = {
  traditionalTotal: 49300,
  ourTotal: 17500,
  savings: 31800,
  traditionalFootnote: '*And you lose it all when you leave',
  ourTagline: 'Plus: You own everything. Forever.',
  traditionalLines: [
    { label: 'SEO Retainer (12 months):', amount: 36000 },
    { label: 'PPC Management (20% of $2K/mo):', amount: 4800 },
    { label: 'Local SEO Add-on:', amount: 6000 },
    { label: 'Setup/Onboarding Fees:', amount: 2500 },
  ],
  ourLines: [
    { label: 'SEO Foundation Setup:', amount: 1500 },
    { label: 'Single-Location Local Setup:', amount: 1500 },
    { label: 'Agentic SMB Site Setup:', amount: 2500 },
    { label: 'Growth + Lite engine (12 months):', amount: 12000 },
  ],
} as const;

/**
 * Install-first ladder (confirmed by Joel 2026-12-12):
 * Course $297 (DIY) -> Install (one-time, the default offer) -> Guidance attach -> DFY monthly
 * (The Answer Engine, reserved for multi-location and larger businesses).
 * Tier names are working names. Publish the range and what an install is, not per-tier feature lists.
 * No guarantee on the install; the 90-day AI-naming guarantee stays with the DFY offer only.
 */
export const installOffer = {
  name: 'Agentic SEO Install',
  oneLine: 'We build your AI visibility system, hand you the keys, and train you to run it.',
  priceRange: '$2,500 to $5,000',
  priceFrom: '$2,500',
  priceTo: '$5,000',
  billing: 'one-time',
  tiers: [
    { name: 'Core Install', price: '$2,500' },
    { name: 'Install + Kickstart', price: '$3,500' },
    { name: 'Install + Launch', price: '$5,000' },
  ],
  timeToRun: 'about 30 minutes a week',
} as const;

/** Guidance attach: monthly review for install buyers only. They still run the system. */
export const guidanceAttach = {
  name: 'Guidance',
  price: '$500/mo',
  monthly: '$500',
  eligibility: 'Install buyers only',
  description: 'We review your queue and results with you each month. You still run it.',
} as const;

export const geoOfferProse = {
  buildMonthly: `a one-time ${geoOffer.build} build plus ${geoOffer.monthly.replace('/mo', '')} a month`,
  full: `${geoOffer.offerName}: a one-time ${geoOffer.build} build plus ${geoOffer.monthly.replace('/mo', '')} a month. ${geoOffer.term}, with a ${geoOffer.guarantee}.`,
} as const;

export const dominationGeoNoteLead = 'Includes baseline GEO/AEO.';
export const dominationGeoNoteCta = 'For a dedicated GEO build see';

export const localSeoLadderSummary = `${monthlyTiers[0].name} ${monthlyTiers[0].price}, ${monthlyTiers[1].name} ${monthlyTiers[1].price}, and ${monthlyTiers[2].name} ${monthlyTiers[2].price}`;

export const localSeoSetupSummary = setupTiers
  .map((tier) => `${tier.name} ${tier.price}`)
  .join(', ');

export function localSeoPublishedPricingBody(marketLead: string): string {
  return `${marketLead} Published monthly plans are ${localSeoLadderSummary}. Foundation setup is location-tiered: ${localSeoSetupSummary}. See our [pricing page](/pricing) for current plans.`;
}

export const seoCardPrice = `From ${seoFoundation.price} setup + ${seoMonthlyTiers[0].price}`;
export const localSeoCardPrice = `From ${setupTiers[0].price} setup + ${monthlyTiers[0].price}`;
export const ecommerceCardPrice = `${ecommerceMonthlyTiers[0].price} to ${ecommerceMonthlyTiers[1].price}`;
export const leadGenCardPrice = funnelSprintOffer.ongoingTiers[0].price;
