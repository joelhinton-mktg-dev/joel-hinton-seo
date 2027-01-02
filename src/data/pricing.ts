/**
 * LIVE pricing source of truth. All pages import from here.
 * Do not hardcode prices elsewhere. Notion points here, not the reverse.
 *
 * Locked ladder (the only public pricing):
 * - DIY course: $297, includes a $300 credit toward done-for-you (diyCourse)
 * - Install (default offer): one-time $2,500 / $3,500 / $5,000 (installOffer)
 * - Guidance: about $500/mo, install buyers only (guidanceAttach). Never a standalone plan.
 * - Done for you: The Answer Engine, $2,500 setup + $1,500/mo, mid-size and
 *   multi-location businesses only, with the 90-day guarantee (geoOffer)
 *
 * Retired, do not reintroduce: the standalone SMB monthly retainer (the $1,500 setup /
 * $500/mo model, Growth / Authority / Domination monthly tiers, and the
 * Single-Location / Multi-Location / Regional Foundation setup tiers).
 * White-label ($297/client) is a separate partner offer and is never quoted alongside this ladder.
 *
 * Where prices may appear: /pricing and /lp/local-seo-offer only. Every other page,
 * component, and blog post describes the offers without a figure and points to
 * pricingHref (use offerLadderProse / localSeoPublishedPricingBody).
 *
 * Not on the ladder and left as-is pending Joel: agenticOffer / agenticEngineTiers
 * (protected /services/agentic-seo page), funnelSprintOffer, ecommerceMonthlyTiers,
 * customToolsOffer.
 */

/** Where content pages send readers for figures. */
export const pricingHref = '/pricing';

/** DIY course, bottom rung of the ladder. */
export const diyCourse = {
  name: 'DIY Course',
  price: '$297',
  credit: '$300 credit toward done-for-you',
  oneLine: 'The full system, nothing withheld. You implement it yourself.',
  serviceLabel: 'DIY Course - $297',
} as const;

/**
 * Install-first ladder (confirmed by Joel 2026-12-12):
 * Course $297 (DIY) -> Install (one-time, the default offer) -> Guidance attach -> DFY monthly
 * (The Answer Engine, reserved for mid-size and multi-location businesses).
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
  price: 'about $500/mo',
  monthly: '$500',
  eligibility: 'Install buyers only',
  description: 'We review your queue and results with you each month. You still run it.',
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
  eligibility: 'For mid-size and multi-location businesses',
  guarantee: '90-day AI citation guarantee',
  features: [
    'Schema, entity mapping, and AI-prompt research',
    'Answer-focused content and Google Business Profile work',
    'AI-citation building and tracking',
    'Monthly measurement on a fixed local prompt set',
  ],
  serviceLabel: 'The Answer Engine - $2,500 build + $1,500/mo',
} as const;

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

/** Install tiers as selectable cards. Name and price only, no per-tier feature lists. */
export const installTierCards = installOffer.tiers.map((tier) => ({
  name: tier.name,
  price: tier.price,
  description: installOffer.oneLine,
  serviceLabel: `${installOffer.name}: ${tier.name} - ${tier.price}`,
}));

/** Single install card (range, not per-tier features). */
export const installCard = {
  name: installOffer.name,
  price: installOffer.priceRange,
  billing: installOffer.billing,
  features: [
    'Built and set up on your accounts',
    'We train you to run it',
    `Runs in ${installOffer.timeToRun}`,
    'You own all of it',
  ],
  serviceLabel: `${installOffer.name} - ${installOffer.priceRange}`,
} as const;

/**
 * Ongoing options on the locked ladder. Guidance is an install attach only;
 * The Answer Engine is the done-for-you monthly offer for mid-size and multi-location businesses.
 */
export const ongoingOptions = [
  {
    name: guidanceAttach.name,
    price: guidanceAttach.price,
    features: [
      'Monthly review of your queue and results',
      'You still run the system',
      `${guidanceAttach.eligibility}, never a standalone plan`,
    ],
    serviceLabel: `${guidanceAttach.name} (install buyers only)`,
    highlighted: false,
  },
  {
    name: geoOffer.offerName,
    price: geoOffer.price,
    features: ['Done for you', geoOffer.eligibility, geoOffer.term, geoOffer.guarantee],
    serviceLabel: geoOffer.serviceLabel,
    highlighted: true,
  },
] as const;

/**
 * Price-free description of the ladder for content outside /pricing.
 * Names the offers, states no figures, and points to the pricing page.
 */
export const offerLadderProse = `We publish our prices on our pricing page. Owners who want to do it themselves can start with the ${diyCourse.name}. Our default offer is the ${installOffer.name}, a one-time build we set up on your accounts and train you to run, and install buyers can add monthly ${guidanceAttach.name}. If you are a mid-size or multi-location business and want it run for you, ${geoOffer.offerName} is our done-for-you service.`;

/** Short price-free ladder line for blog prose and FAQ answers (plain text, no link). */
export const offerLadderShort = `Our own work starts with a one-time ${installOffer.name} that we build and train you to run, with optional monthly ${guidanceAttach.name} for install buyers and ${geoOffer.offerName}, a done-for-you option for mid-size and multi-location businesses. Current prices are on our pricing page.`;

/** Same line for markdown blog bodies, with the pricing link. */
export const offerLadderShortMd = offerLadderShort.replace('our pricing page.', `our [pricing page](${pricingHref}).`);

/** Price-free rows for blog tables that describe how AIO structures its own pricing. */
export const offerStructureRows = {
  setup: `With us: a one-time ${installOffer.name}, scoped to your services and cities`,
  ongoing: `With us: optional. ${guidanceAttach.name} for install buyers, or ${geoOffer.offerName} done for you for mid-size and multi-location businesses`,
} as const;

/** Full ladder with figures. For /pricing and /lp/local-seo-offer only. */
export const publishedPricingSummary = `The ${diyCourse.name} is ${diyCourse.price} and includes a ${diyCourse.credit}. Our default offer is the ${installOffer.name}, a one-time build at ${installOffer.priceRange} that we set up on your accounts and train you to run. Install buyers can add ${guidanceAttach.name} at ${guidanceAttach.price}. For mid-size and multi-location businesses that want it run for you, ${geoOffer.offerName} is ${geoOffer.build} to build plus ${geoOffer.monthly.replace('/mo', '')} a month.`;

/** Recommended options for /pricing, one per rung of the locked ladder. */
export const pricingBundles = [
  {
    name: diyCourse.name,
    total: diyCourse.price,
    services: ['The full system, nothing withheld', 'You implement it yourself', diyCourse.credit],
    description: 'For owners, consultants, and small teams willing to implement',
    savings: 'Lowest cost way in',
    serviceLabel: diyCourse.serviceLabel,
  },
  {
    name: installOffer.name,
    total: `${installOffer.priceRange}, ${installOffer.billing}`,
    services: [
      ...installOffer.tiers.map((tier) => `${tier.name} (${tier.price})`),
      `Optional ${guidanceAttach.name} at ${guidanceAttach.price}`,
    ],
    description: installOffer.oneLine,
    savings: 'Our default offer',
    popular: true,
    serviceLabel: installCard.serviceLabel,
  },
  {
    name: geoOffer.offerName,
    total: geoOffer.price,
    services: ['Done for you', geoOffer.term, geoOffer.guarantee],
    description: `We run the system for you. ${geoOffer.eligibility}.`,
    savings: 'Fully managed',
    serviceLabel: geoOffer.serviceLabel,
  },
] as const;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

const roiTraditionalLines = [
  { label: 'SEO Retainer (12 months):', amount: 36000 },
  { label: 'PPC Management (20% of $2K/mo):', amount: 4800 },
  { label: 'Local SEO Add-on:', amount: 6000 },
  { label: 'Setup/Onboarding Fees:', amount: 2500 },
];
const roiOurLines = [
  { label: `${installOffer.name} (${installOffer.tiers[0].name}):`, amount: 2500 },
  { label: `${guidanceAttach.name} (optional, ${guidanceAttach.price} for 12 months):`, amount: 6000 },
];
const sumAmounts = (lines: { amount: number }[]) => lines.reduce((total, line) => total + line.amount, 0);

/** Year-one ROI comparison for /pricing. Amounts in USD (integers). Install + Guidance example. */
export const roiComparison = {
  traditionalTotal: sumAmounts(roiTraditionalLines),
  ourTotal: sumAmounts(roiOurLines),
  savings: sumAmounts(roiTraditionalLines) - sumAmounts(roiOurLines),
  traditionalFootnote: '*And you lose it all when you leave',
  ourTagline: 'Plus: You own everything. Forever.',
  traditionalLines: roiTraditionalLines,
  ourLines: roiOurLines,
} as const;

export const geoOfferProse = {
  buildMonthly: `a one-time ${geoOffer.build} build plus ${geoOffer.monthly.replace('/mo', '')} a month`,
  full: `${geoOffer.offerName}: a one-time ${geoOffer.build} build plus ${geoOffer.monthly.replace('/mo', '')} a month. ${geoOffer.term}, with a ${geoOffer.guarantee}.`,
} as const;

/** Location and area pages: market context plus the price-free ladder and a pricing-page link. */
export function localSeoPublishedPricingBody(marketLead: string): string {
  return `${marketLead} ${offerLadderProse} See our [pricing page](${pricingHref}) for current prices.`;
}

/** Service-card price slots outside /pricing: offer shape, no figure. */
export const seoCardPrice = 'One-time install, see pricing';
export const localSeoCardPrice = seoCardPrice;
export const geoCardPrice = 'Done for you, see pricing';
export const ecommerceCardPrice = 'Monthly plans, see pricing';
export const leadGenCardPrice = 'Pay for leads, see pricing';
