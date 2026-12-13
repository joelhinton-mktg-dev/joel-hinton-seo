/**
 * AI Visibility Roadmap funnel (/roadmap quiz -> /roadmap/result).
 * Source of truth for the quiz options, trade profiles, segmentation floor,
 * and the VSL + booking constants. Spec: vsl-funnel-spec-2026-12-10.md (v2).
 *
 * Roadmap copy is qualitative on purpose: what the AI engines read and what to fix.
 * No statistics here. The live engine check of a real business happens on the call.
 */

/**
 * PLACEHOLDER: YouTube video ID for the unlisted VSL (the part after "v=").
 * Joel supplies. Leave as '' until the video is uploaded; the embed renders only when set.
 */
export const YOUTUBE_VIDEO_ID = '';

/**
 * PLACEHOLDER: Google Calendar appointment scheduling link for the Gap Analysis call.
 * Joel supplies. Leave as '' until live; booking buttons show "Booking opens soon" while unset.
 */
export const BOOKING_URL = '';

/** sessionStorage key the quiz writes and the result page reads. */
export const ROADMAP_STORAGE_KEY = 'aio_roadmap_answers';

export type RevenueBandId = 'under-10k' | '10k-25k' | '25k-50k' | '50k-plus';

export const revenueBands: readonly { id: RevenueBandId; label: string; meetsFloor: boolean }[] = [
  { id: 'under-10k', label: 'Under $10k / month', meetsFloor: false },
  { id: '10k-25k', label: '$10k - $25k / month', meetsFloor: true },
  { id: '25k-50k', label: '$25k - $50k / month', meetsFloor: true },
  { id: '50k-plus', label: '$50k+ / month', meetsFloor: true },
];

export type WebsiteAnswer = 'yes' | 'no' | '';

export interface Fix {
  title: string;
  detail: string;
}

export interface TradeProfile {
  /** What a customer calls the business, singular ("plumber"). */
  noun: string;
  /** Questions buyers ask the engines. {city} is replaced with the visitor's city. */
  buyerQuestions: string[];
  /** What ChatGPT, Perplexity, and Google AI Overviews lean on for this trade. */
  engineSources: string[];
  /** The 3-5 fixes that matter most, in priority order. */
  fixes: Fix[];
}

export interface Trade {
  id: string;
  label: string;
  /** How the trade reads mid-sentence ("for {phrase} in {city}"). */
  phrase: string;
  profile?: TradeProfile;
}

const plumbing: TradeProfile = {
  noun: 'plumber',
  buyerQuestions: [
    'Who is the best emergency plumber in {city}?',
    'Which plumbers in {city} do water heater replacement?',
    'Is there a plumber near {city} open on weekends?',
  ],
  engineSources: [
    'Your Google Business Profile: categories, services, hours, and whether emergency service is stated plainly',
    'Directory listings like Angi, HomeAdvisor, Yelp, and the BBB, which often say more about you than your own site does',
    'Review text that names the job and the neighborhood ("fixed our slab leak in ...")',
    'Service pages that answer the exact question in the first lines, not a generic "we do it all" page',
  ],
  fixes: [
    { title: 'One page per money service', detail: 'Water heaters, drain cleaning, leak detection, repiping, and emergency service each get their own page that answers the buyer question in the first two sentences.' },
    { title: 'Say "24/7" where the engines can read it', detail: 'If you take emergency calls, state the hours and response area as plain text on your site and Google Business Profile, not inside an image.' },
    { title: 'Fix your directory footprint', detail: 'Match your name, phone, service area, and service list across Angi, HomeAdvisor, Yelp, and the BBB so the engines stop seeing conflicting facts.' },
    { title: 'Ask for reviews that name the job', detail: 'A review that says "replaced our water heater in {city}" gives an engine something to quote. "Great service" does not.' },
    { title: 'Add a service area page for {city}', detail: 'Name the neighborhoods you actually cover and the jobs you do there, so the engines can connect you to local questions.' },
  ],
};

const roofing: TradeProfile = {
  noun: 'roofer',
  buyerQuestions: [
    'Who are the most trusted roofers in {city}?',
    'Which roofing companies in {city} handle insurance claims?',
    'Who does metal roof installation near {city}?',
  ],
  engineSources: [
    'Directory and review platforms (Google, Angi, BBB, Yelp) and the language inside the reviews',
    'Manufacturer certification listings and license records',
    'Pages that explain storm damage, insurance claims, and roof types in plain language',
    'Your Google Business Profile services list and photos of real local jobs',
  ],
  fixes: [
    { title: 'Write the insurance claim page', detail: 'Buyers ask the engines how claims work. A clear page on how you handle inspections, adjusters, and paperwork in {city} gives the engines an answer to quote with your name on it.' },
    { title: 'Separate pages for repair, replacement, and each roof type', detail: 'Shingle, metal, tile, and flat roofs are different questions. One "roofing services" page cannot answer all of them.' },
    { title: 'Put your credentials in text', detail: 'License number, manufacturer certifications, and warranty terms belong on the page as text the engines can read.' },
    { title: 'Show local proof', detail: 'Project pages or photo captions that name the neighborhood and the job give the engines a reason to connect you to {city}.' },
  ],
};

const hvac: TradeProfile = {
  noun: 'HVAC company',
  buyerQuestions: [
    'Who is the best AC repair company in {city}?',
    'Which HVAC companies in {city} offer maintenance plans?',
    'Who installs heat pumps near {city}?',
  ],
  engineSources: [
    'Google Business Profile categories (AC repair, HVAC contractor, heating) and listed services',
    'Directories and review sites, especially review text that names the system and the problem',
    'Pages that answer cost and timing questions ("how long does an AC install take")',
    'Brand dealer listings for the equipment you install',
  ],
  fixes: [
    { title: 'Split repair, install, and maintenance', detail: 'Each gets its own page with a direct answer up top. Engines pick the page that matches the question.' },
    { title: 'Publish your maintenance plan in plain text', detail: 'What it includes, how often, and who it is for. Buyers ask about this, and a plan buried in a PDF gives the engines nothing to read.' },
    { title: 'Answer the cost question honestly', detail: 'A page that explains what drives replacement cost in {city} gets read and quoted even without exact prices.' },
    { title: 'Claim your dealer and directory listings', detail: 'Make sure brand dealer pages and directories show the same name, phone, and service area as your site.' },
  ],
};

const electrical: TradeProfile = {
  noun: 'electrician',
  buyerQuestions: [
    'Who is a licensed electrician in {city} I can trust?',
    'Which electricians near {city} install EV chargers?',
    'Who does panel upgrades in {city}?',
  ],
  engineSources: [
    'License lookups and directory listings that confirm you are licensed and local',
    'Google Business Profile services and review text that names specific jobs',
    'Pages for specific jobs: panel upgrades, EV chargers, generators, rewiring',
    'Safety and code explanations written for homeowners',
  ],
  fixes: [
    { title: 'Build pages for the jobs people search by name', detail: 'Panel upgrades, EV charger installs, generators, and lighting each need a page that answers the question directly.' },
    { title: 'State your license and insurance as text', detail: 'Engines lean on trust signals for electrical work. Put the license number and coverage on the site, not just on the truck.' },
    { title: 'Line up your Google Business Profile services', detail: 'List each service you want to be named for, with a short description, so the profile matches your pages.' },
    { title: 'Ask for reviews that say what you did', detail: '"Installed our EV charger in {city}" is quotable. Coach customers on what to mention.' },
  ],
};

const remodeling: TradeProfile = {
  noun: 'remodeler',
  buyerQuestions: [
    'Who are the best kitchen remodelers in {city}?',
    'Which contractors in {city} do bathroom remodels?',
    'Who does home additions near {city}?',
  ],
  engineSources: [
    'Project galleries and case pages that describe the scope, not just photos',
    'Houzz, Angi, BBB, and Google reviews, plus the words customers use in them',
    'Pages that explain the remodel process, timelines, and permits in plain language',
    'Your Google Business Profile services and project photos',
  ],
  fixes: [
    { title: 'Turn photo galleries into project pages', detail: 'A short write-up per project (room, scope, neighborhood) gives the engines text to read. Photos alone give them nothing.' },
    { title: 'One page per remodel type', detail: 'Kitchens, bathrooms, additions, and whole-home each get a page with a direct answer to the buyer question.' },
    { title: 'Explain your process', detail: 'How a remodel works with you, start to finish, including permits in {city}. This is what buyers ask before they call.' },
    { title: 'Clean up Houzz and directory profiles', detail: 'Match services and service area to your site so the engines see one consistent business.' },
  ],
};

const landscaping: TradeProfile = {
  noun: 'landscaper',
  buyerQuestions: [
    'Who is the best landscaping company in {city}?',
    'Which landscapers near {city} do weekly lawn care?',
    'Who installs pavers and hardscaping in {city}?',
  ],
  engineSources: [
    'Google Business Profile services, photos, and review text',
    'Directory listings like Yelp, Angi, and Nextdoor recommendations',
    'Pages that separate maintenance from design and install work',
    'Local content about plants, seasons, and HOA rules in your area',
  ],
  fixes: [
    { title: 'Separate maintenance from projects', detail: 'Lawn care, design, hardscaping, and irrigation are different buyer questions. Give each one a page.' },
    { title: 'Name the areas you service', detail: 'A service area page for {city} that lists the neighborhoods you cover helps the engines connect you to local questions.' },
    { title: 'Write about your local conditions', detail: 'What grows well, when to plant, and HOA basics in {city}. Engines quote businesses that show they know the area.' },
    { title: 'Caption your project photos', detail: 'Short text on each project (what, where) turns a gallery into something an engine can read.' },
  ],
};

const dental: TradeProfile = {
  noun: 'dentist',
  buyerQuestions: [
    'Who is the best family dentist in {city}?',
    'Which dentists in {city} take new patients?',
    'Where can I get dental implants near {city}?',
  ],
  engineSources: [
    'Google Business Profile, Healthgrades, Zocdoc, and Yelp listings plus their reviews',
    'Provider bio pages with credentials stated as text',
    'Treatment pages that explain procedures, recovery, and insurance in plain language',
    'Whether you clearly say you accept new patients and which insurance you take',
  ],
  fixes: [
    { title: 'One page per treatment you want to be named for', detail: 'Implants, Invisalign, emergency dental, and cosmetic work each need a page that answers the patient question up top.' },
    { title: 'Write real provider bios', detail: 'Credentials, training, and what each dentist focuses on, as text. Engines lean on these for health questions.' },
    { title: 'State new patients and insurance plainly', detail: 'If you take new patients and specific plans, say it on the site and the profile. Patients ask the engines this directly.' },
    { title: 'Match your health directory listings', detail: 'Healthgrades, Zocdoc, and similar listings should match your site on providers, services, and location.' },
  ],
};

const legal: TradeProfile = {
  noun: 'attorney',
  buyerQuestions: [
    'Who is the best personal injury lawyer in {city}?',
    'Which family law attorneys in {city} offer consultations?',
    'Who handles estate planning near {city}?',
  ],
  engineSources: [
    'Attorney bio pages with bar admissions and practice areas as text',
    'Legal directories like Avvo, Justia, FindLaw, and Martindale',
    'Practice area pages that explain the process in plain language',
    'Google reviews and how clearly the firm states where it practices',
  ],
  fixes: [
    { title: 'One page per practice area', detail: 'Each area you want to be named for gets a page that answers the client question in the first lines, written for a person, not a judge.' },
    { title: 'Strengthen attorney bios', detail: 'Bar admissions, practice focus, and years in practice as text. Engines lean on this for legal questions.' },
    { title: 'Audit your legal directory profiles', detail: 'Avvo, Justia, FindLaw, and Martindale should match your site on attorneys, practice areas, and office location.' },
    { title: 'Answer the process questions', detail: 'What happens after you call, what a consultation looks like, how fees work in general terms. These pages get quoted.' },
  ],
};

const homeCleaning: TradeProfile = {
  noun: 'cleaning company',
  buyerQuestions: [
    'Who is the best house cleaning service in {city}?',
    'Which cleaners near {city} do move-out cleaning?',
    'Is there a recurring maid service in {city} that brings supplies?',
  ],
  engineSources: [
    'Google Business Profile services and review text',
    'Directories and booking platforms like Yelp, Angi, and Thumbtack',
    'Pages that spell out what each clean includes',
    'Trust signals stated as text: background checks, insurance, guarantees',
  ],
  fixes: [
    { title: 'Spell out what each clean includes', detail: 'Standard, deep, move-out, and recurring each get a page with a checklist. "What is included" is the question buyers ask first.' },
    { title: 'Put trust signals in writing', detail: 'Background checks, insurance, and your re-clean policy belong as text on the site and profile.' },
    { title: 'Cover your service area', detail: 'A page for {city} naming the neighborhoods you serve helps the engines answer "near me" questions with your name.' },
    { title: 'Line up your booking platform profiles', detail: 'Make Thumbtack, Yelp, and Angi match your site so the engines see one consistent business.' },
  ],
};

const autoRepair: TradeProfile = {
  noun: 'auto repair shop',
  buyerQuestions: [
    'Who is an honest mechanic in {city}?',
    'Which auto shops near {city} work on my make of car?',
    'Where can I get brakes done in {city} today?',
  ],
  engineSources: [
    'Google reviews and the words customers use in them ("honest", "fair price", the make of car)',
    'Directory listings like Yelp, RepairPal, and the BBB',
    'Pages for specific services and the makes you work on',
    'Certifications like ASE stated as text',
  ],
  fixes: [
    { title: 'Pages for the services people ask about by name', detail: 'Brakes, diagnostics, AC, transmissions, and inspections each get a page with a direct answer.' },
    { title: 'List the makes you specialize in', detail: 'If you are strong on certain makes, say so in text. Engines match these to buyer questions.' },
    { title: 'State certifications and warranty terms', detail: 'ASE and any parts and labor warranty as text on the site and profile.' },
    { title: 'Ask for reviews that mention the car and the job', detail: '"Fixed the brakes on my Tacoma in {city}" is what an engine can quote.' },
  ],
};

/** Fallback for "other" and listed trades without a dedicated profile. */
export const genericProfile: TradeProfile = {
  noun: 'business',
  buyerQuestions: [
    'Who should I call for {trade} in {city}?',
    'Which {trade} companies near {city} have the best reviews?',
    'Who do people recommend for {trade} in {city}?',
  ],
  engineSources: [
    'Your Google Business Profile: categories, services, and how clearly it says what you do and where',
    'Directory and review sites, which often describe you better than your own website does',
    'Review text that names the job and the area',
    'Service pages that answer the buyer question in the first lines',
  ],
  fixes: [
    { title: 'One page per main service', detail: 'Each service you want to be named for gets a page that answers the buyer question in the first two sentences.' },
    { title: 'Make your Google Business Profile match your site', detail: 'Same services, same service area, same hours. Conflicting facts make the engines pick someone else.' },
    { title: 'Fix your directory footprint', detail: 'Check the directories that rank for your trade in {city} and make them match your site.' },
    { title: 'Ask for reviews that name the job and the area', detail: 'Specific reviews give the engines something to quote. Generic ones do not.' },
    { title: 'Add a service area page for {city}', detail: 'Name the neighborhoods you cover and what you do there.' },
  ],
};

/** Listed local service trades. Every id here counts toward the qualification floor. */
export const trades: readonly Trade[] = [
  { id: 'plumbing', label: 'Plumbing', phrase: 'plumbing', profile: plumbing },
  { id: 'roofing', label: 'Roofing', phrase: 'roofing', profile: roofing },
  { id: 'hvac', label: 'HVAC', phrase: 'HVAC', profile: hvac },
  { id: 'electrical', label: 'Electrical', phrase: 'electrical work', profile: electrical },
  { id: 'remodeling', label: 'Remodeling', phrase: 'remodeling', profile: remodeling },
  { id: 'landscaping', label: 'Landscaping / Lawn care', phrase: 'landscaping', profile: landscaping },
  { id: 'dental', label: 'Dental', phrase: 'dental care', profile: dental },
  { id: 'legal', label: 'Legal / Law firm', phrase: 'legal services', profile: legal },
  { id: 'home-cleaning', label: 'Home cleaning', phrase: 'home cleaning', profile: homeCleaning },
  { id: 'auto-repair', label: 'Auto repair', phrase: 'auto repair', profile: autoRepair },
  { id: 'pest-control', label: 'Pest control', phrase: 'pest control' },
  { id: 'painting', label: 'Painting', phrase: 'painting' },
  { id: 'garage-doors', label: 'Garage doors', phrase: 'garage door service' },
  { id: 'pool-service', label: 'Pool service', phrase: 'pool service' },
  { id: 'tree-service', label: 'Tree service', phrase: 'tree service' },
  { id: 'flooring', label: 'Flooring', phrase: 'flooring' },
  { id: 'fencing', label: 'Fencing', phrase: 'fencing' },
  { id: 'pressure-washing', label: 'Pressure washing', phrase: 'pressure washing' },
];

export const OTHER_TRADE_ID = 'other';

export function getTrade(id: string): Trade | undefined {
  return trades.find((t) => t.id === id);
}

export function isListedTrade(id: string): boolean {
  return trades.some((t) => t.id === id);
}

export interface RoadmapAnswers {
  firstName: string;
  email: string;
  trade: string;
  /** Free text when trade is "other". */
  tradeOther: string;
  city: string;
  revenue: RevenueBandId | '';
  website: WebsiteAnswer;
}

export type Segment = 'qualified' | 'value';

/**
 * Qualification floor (locked by Joel 2026-12-12):
 * listed local service trade AND website = yes AND revenue band >= $10k/mo.
 * Everything else goes to the value track. An unanswered website question is not "yes".
 */
export function getSegment(a: Pick<RoadmapAnswers, 'trade' | 'website' | 'revenue'>): Segment {
  const band = revenueBands.find((b) => b.id === a.revenue);
  const qualified = isListedTrade(a.trade) && a.website === 'yes' && band?.meetsFloor === true;
  return qualified ? 'qualified' : 'value';
}

export interface Roadmap {
  /** Mid-sentence trade name, e.g. "HVAC" or "pest control". */
  tradePhrase: string;
  noun: string;
  city: string;
  buyerQuestions: string[];
  engineSources: string[];
  fixes: Fix[];
  segment: Segment;
}

const fill = (text: string, city: string, tradeName: string) =>
  text.replace(/\{city\}/g, city).replace(/\{trade\}/g, tradeName);

export function buildRoadmap(a: RoadmapAnswers): Roadmap {
  const trade = getTrade(a.trade);
  const profile = trade?.profile ?? genericProfile;
  const tradePhrase = (trade?.phrase ?? a.tradeOther.trim().toLowerCase()) || 'local service';
  const city = a.city.trim() || 'your area';
  return {
    tradePhrase,
    noun: trade?.profile ? profile.noun : `${tradePhrase} business`,
    city,
    buyerQuestions: profile.buyerQuestions.map((q) => fill(q, city, tradePhrase)),
    engineSources: profile.engineSources.map((src) => fill(src, city, tradePhrase)),
    fixes: profile.fixes.map((f) => ({
      title: fill(f.title, city, tradePhrase),
      detail: fill(f.detail, city, tradePhrase),
    })),
    segment: getSegment(a),
  };
}

/** VCL proof, GSC-verified Dec 5-7 2026. Do not add other proof here. */
export const vclProof = {
  summary: 'A Christmas light installation site we built from zero in Volusia County.',
  points: ['71 of 72 pages indexed', 'Money pages in the Google top 10', 'First lead inside the first month'],
} as const;
