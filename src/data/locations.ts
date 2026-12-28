import type { Metadata } from 'next';
import {
  altamonteSpringsLocalContent,
  daytonaBeachLocalContent,
  delandLocalContent,
  flaglerBeachLocalContent,
  hollyHillLocalContent,
  newSmyrnaBeachLocalContent,
  ormondBeachLocalContent,
  palmCoastLocalContent,
  portOrangeLocalContent,
  sanfordLocalContent,
} from './locationLocalContent';
import { geoOffer, installOffer, localSeoPublishedPricingBody } from './pricing';

export interface Location {
  id: string;
  slug: string;
  city: string;
  region: string;
  tagline: string;
  description: string;
  isHomeBase?: boolean;
  features: string[];
  services: string[];
  neighborhoods: string[];
  nearbyAreas: string[];
  coordinates: {
    latitude: string;
    longitude: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  uniqueSellingPoints: {
    title: string;
    description: string;
  }[];
  heroHeadline?: string;
  heroTagline?: string;
  supplementalCopy?: string;
  localContent?: { heading: string; body: string }[];
  faqs?: { question: string; answer: string }[];
  /** When true, LocationPage also emits FAQPage JSON-LD built from faqs. */
  faqSchema?: boolean;
  preFaqSection?: { heading: string; body: string };
  datePublished?: string;
  dateModified?: string;
}

export const locations: Location[] = [
  {
    id: 'daytona-beach',
    slug: 'daytona-beach',
    city: 'Daytona Beach',
    region: 'Volusia County',
    tagline: 'NASCAR Culture & Motorsports Town',
    description: 'Born and raised in Daytona Beach, I understand the unique psychology that drives our community - from NASCAR Nation to beach tourism, from snowbird seasons to Bike Week crowds.',
    isHomeBase: true,
    features: ['NASCAR Culture', 'Beach Tourism', 'Motorsports Events', 'Snowbird Season'],
    services: ['Local SEO', 'Google Business Profile', 'Content Marketing', 'Paid Advertising'],
    neighborhoods: ['Main Street District', 'Downtown Daytona Beach', 'Seabreeze', 'Midtown'],
    nearbyAreas: ['Ormond Beach', 'Port Orange', 'South Daytona', 'Holly Hill'],
    coordinates: { latitude: '29.2108', longitude: '-81.0228' },
    seo: {
      metaTitle: 'Daytona Beach, FL: Areas & Businesses We Serve',
      metaDescription: 'The Daytona Beach neighborhoods and businesses we work with, from beachside to LPGA, and how visitor and resident searches differ in each part of town.',
      keywords: ['Daytona Beach service area', 'Daytona Beach neighborhoods', 'Daytona Beach business marketing', 'motorsports tourism']
    },
    uniqueSellingPoints: [
      { title: 'NASCAR Culture Knowledge', description: 'Deep understanding of motorsports tourism and race-week marketing psychology.' },
      { title: 'Beach Tourism Marketing', description: 'Seasonal strategies for snowbirds, spring breakers, and year-round visitors.' },
      { title: 'Home Base Advantage', description: 'Same-day meetings, fastest response times, and deep community connections.' }
    ],
    heroHeadline: 'Helping Daytona Beach Businesses Get Found,',
    heroTagline: 'From Beachside to LPGA',
    dateModified: '2026-12-16T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Daytona Beach marketing?',
        answer: 'Yes. Daytona Beach is our home base, and we work across Volusia County. We plan around how each part of town searches, from beachside visitors to mainland residents.',
      },
      {
        question: 'What industries do you serve in Daytona Beach?',
        answer: 'We work with all types of local businesses in Daytona Beach including home services, healthcare, real estate, restaurants, retail, and professional services. Our strategies are customized for each industry.',
      },
      {
        question: 'How quickly can I see results?',
        answer: 'For [local SEO](/services/local-seo) in Daytona Beach, we are seeing page one in 45 to 60 days, with many terms in the top 30. Results are measured, never promised, and competitive searches take longer.',
      },
      {
        question: 'Is SEO still relevant in 2026?',
        answer: 'Yes. Buyers still start on Google, and AI answers are built from the same web Google indexes. A business with strong local pages and reviews is the business both systems recommend.',
      },
      {
        question: 'Is it worth it to pay for SEO services?',
        answer: 'In Daytona Beach, one booked job a month from search usually covers a month of service. We report the calls and rankings behind that math every month.',
      },
      {
        question: 'Who provides AI visibility services in Daytona Beach?',
        answer: 'AIO Growth SEO, based here in Daytona Beach. AI visibility means getting your business mentioned, recommended, and cited when buyers ask ChatGPT, Perplexity, and Google AI Overviews who to hire. We track a fixed set of buyer questions every week, then do the page, profile, and review work that moves the answers. You see the same questions measured again after each change. See [GEO optimization](/services/geo-optimization) for how the work runs.',
      },
      {
        question: 'Can you help my Daytona Beach business show up in ChatGPT answers?',
        answer: 'Yes, that is the core of our [AI visibility work](/services/geo-optimization). ChatGPT names businesses it can verify from consistent profiles, reviews, and pages with real local detail. We start by scanning the exact questions your buyers ask, then fix what the engines read, then measure the same questions again so you can see the movement. No guessing about whether the work did anything, because the answers either changed or they did not.',
      },
    ],
    localContent: daytonaBeachLocalContent,
  },
  {
    id: 'ormond-beach',
    slug: 'ormond-beach',
    city: 'Ormond Beach',
    region: 'Volusia County',
    tagline: 'Birthplace of Speed Marketing',
    description: 'Ormond Beach combines historic charm with modern affluence. From the Birthplace of Speed heritage to upscale residential communities, we understand what drives this market.',
    features: ['Historic Heritage', 'Affluent Demographics', 'Retail Centers', 'Golf Communities'],
    services: ['Local SEO', 'Reputation Management', 'Content Marketing', 'Social Media'],
    neighborhoods: ['Ormond-by-the-Sea', 'Tomoka Oaks', 'Halifax Plantation', 'Breakaway Trails'],
    nearbyAreas: ['Daytona Beach', 'Flagler Beach', 'Palm Coast'],
    coordinates: { latitude: '29.2858', longitude: '-81.0559' },
    seo: {
      metaTitle: 'Local SEO Services in Ormond Beach, Florida',
      metaDescription: 'Local SEO for Ormond Beach businesses — medical practices, home services, professional services, and restaurants. Affluent market, lower competition than Daytona. We know how to win it.',
      keywords: ['Ormond Beach SEO', 'Ormond Beach marketing', 'birthplace of speed', 'Ormond Beach digital marketing']
    },
    heroHeadline: 'Local SEO & Content Marketing',
    heroTagline: 'for Ormond Beach, Florida',
    supplementalCopy: `Local SEO services in Ormond Beach are provided by AIO Growth SEO, based next door in Daytona Beach. The work covers Google Business Profile optimization, local SEO, content marketing, and AI search visibility for medical and dental practices, legal and financial services, home services, and restaurants across Ormond Beach. Most businesses start with a one-time install at ${installOffer.priceRange}. Done-for-you runs ${geoOffer.build} to build plus ${geoOffer.monthly.replace('/mo', '')} a month.`,
    faqSchema: true,
    dateModified: '2026-12-27T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Ormond Beach marketing?',
        answer: "Yes. We're based in Daytona Beach, right next door, and Ormond is one of our core markets. We know the Granada Boulevard corridor, the US-1 service strip, and the residential west side differently — because they perform differently in local search. A med spa on Granada and an HVAC company on US-1 are not the same campaign. We build for the actual geography.",
      },
      {
        question: 'What industries do you serve in Ormond Beach?',
        answer: "Medical and dental practices, financial and legal services, high-end home services (roofing, HVAC, landscaping, pools), restaurants and hospitality, golf and lifestyle businesses, and professional services. Ormond's demographics skew older and more affluent than the rest of Volusia — buyers here research more and spend more, which means content depth and online credibility close more deals than rank alone.",
      },
      {
        question: 'How quickly can I see results?',
        answer: "Google Business Profile improvements typically show within 30–60 days. Map pack movement in Ormond's mid-competition categories usually follows within 60–90 days. One seasonal note: optimizing before October captures the snowbird re-entry wave — returning seasonal residents search like new arrivals every fall. Profiles tuned before that window have a real advantage over ones that start in January.",
      },
    ],
    preFaqSection: {
      heading: 'What Local SEO Costs in Ormond Beach',
      body: localSeoPublishedPricingBody(
        'Ormond Beach is a more affluent market than Daytona Beach proper, but local search competition is still manageable for a focused campaign. Medical, legal, and financial services win here on content depth and credibility, not a big-city rate card.'
      ),
    },
    uniqueSellingPoints: [
      { title: 'Affluent Market Understanding', description: 'Marketing strategies for higher-income demographics and luxury services.' },
      { title: 'Historic Heritage Marketing', description: 'Leveraging the Birthplace of Speed story for unique brand positioning.' },
      { title: 'Golf Community Expertise', description: 'Targeting residents of premium golf course communities.' }
    ],
    localContent: ormondBeachLocalContent,
  },
  {
    id: 'port-orange',
    slug: 'port-orange',
    city: 'Port Orange',
    region: 'Volusia County',
    tagline: 'Family-Focused Community Marketing',
    description: 'Port Orange is a family-oriented community with excellent schools and growing neighborhoods. Our marketing strategies connect with families and local service providers.',
    features: ['Family Demographics', 'Growing Community', 'Retail Growth', 'School Districts'],
    services: ['Local SEO', 'Google Ads', 'Social Media Marketing', 'Email Marketing'],
    neighborhoods: ['Cypress Head', 'Waters Edge', 'Sanctuary', 'Willow Run'],
    nearbyAreas: ['Daytona Beach', 'New Smyrna Beach', 'South Daytona'],
    coordinates: { latitude: '29.1383', longitude: '-80.9956' },
    seo: {
      metaTitle: 'Local SEO Services in Port Orange, Florida',
      metaDescription: 'Local SEO for Port Orange businesses — one of Volusia County\'s fastest-growing markets with strong residential demographics. We help contractors, medical practices, and professional services rank where Port Orange buyers are searching.',
      keywords: ['Port Orange marketing', 'Port Orange SEO', 'Port Orange digital marketing', 'family marketing']
    },
    heroHeadline: 'Local SEO & Digital Marketing',
    heroTagline: 'for Port Orange, Florida',
    supplementalCopy: `Local SEO services in Port Orange are provided by AIO Growth SEO, based ten minutes away in Daytona Beach. The work covers Google Business Profile optimization, local SEO, review generation, and AI search visibility for home services, medical and dental practices, and family businesses across Port Orange. Most businesses start with a one-time install at ${installOffer.priceRange}. Done-for-you runs ${geoOffer.build} to build plus ${geoOffer.monthly.replace('/mo', '')} a month.`,
    faqSchema: true,
    dateModified: '2026-12-27T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Port Orange marketing?',
        answer: 'Yes. Port Orange is one of our core Volusia County markets and where a significant share of our home service and medical clients operate. We know the Dunlawton Avenue commercial strip, the residential west side, and the difference between competing for Daytona Beach searches versus Port Orange-specific ones. They are not the same campaign.',
      },
      {
        question: 'What industries do you serve in Port Orange?',
        answer: "HVAC, plumbing, roofing, electrical, and home services; medical and dental practices; legal and financial services; restaurants and retail; and real estate. Port Orange's demographics skew toward established homeowners with high service demand across all of these categories.",
      },
      {
        question: 'How quickly can I see results?',
        answer: "Google Business Profile improvements typically appear within 30-60 days. Map pack movement in Port Orange's competitive but manageable categories follows within 60-90 days. One timing advantage: Port Orange's proximity to Daytona Beach means that when you rank well here, you often pull impressions from the broader south Volusia search radius as well.",
      },
    ],
    preFaqSection: {
      heading: 'What Local SEO Costs in Port Orange',
      body: localSeoPublishedPricingBody(
        'Port Orange is a mid-competition market with strong residential density and growing commercial corridors along Dunlawton and US-1. Home services often see faster map pack movement here than in Daytona proper. Medical, dental, and legal services win on content depth.'
      ),
    },
    uniqueSellingPoints: [
      { title: 'Family Market Expertise', description: 'Understanding the needs and buying patterns of family households.' },
      { title: 'Growing Community', description: 'Positioning businesses for growth in one of Florida fastest-growing areas.' },
      { title: 'Local Service Focus', description: 'Marketing strategies for home services, healthcare, and family businesses.' }
    ],
    localContent: portOrangeLocalContent,
  },
  {
    id: 'palm-coast',
    slug: 'palm-coast',
    city: 'Palm Coast',
    region: 'Flagler County',
    tagline: 'Flagler County Growth Leader',
    description: 'Palm Coast SEO and marketing for Flagler County businesses in Florida fastest-growing family market. We help you rank in the local pack, earn AI recommendations, and convert searches from new residents, retirees, and healthcare and real estate brands.',
    features: ['Rapid Growth', 'Retirement Community', 'New Construction', 'Coastal Living'],
    services: ['Local SEO', 'Real Estate Marketing', 'Healthcare Marketing', 'Lead Generation'],
    neighborhoods: ['Palm Harbor', 'Grand Haven', 'European Village', 'Hammock Beach'],
    nearbyAreas: ['Flagler Beach', 'Bunnell', 'Ormond Beach'],
    coordinates: { latitude: '29.5844', longitude: '-81.2078' },
    seo: {
      metaTitle: 'Local SEO Services in Palm Coast, Florida',
      metaDescription: 'Palm Coast is Florida\'s fastest-growing family market. We help Flagler County businesses rank in local search before competitors catch on.',
      keywords: ['Palm Coast SEO', 'Palm Coast SEO company', 'Palm Coast marketing', 'Palm Coast digital marketing', 'Flagler County SEO', 'local SEO Palm Coast']
    },
    heroHeadline: 'Palm Coast SEO',
    heroTagline: '& Flagler County Marketing',
    supplementalCopy: 'Palm Coast SEO is a distinct local-search game from Daytona or Orlando: dual demographics (retirees and young families), rapid new construction, and neighborhood-by-neighborhood proximity in the map pack. We build Palm Coast-specific GBP optimization, citation accuracy, review velocity, and location pages so you rank for Palm Coast SEO queries, not just generic statewide terms.',
    dateModified: '2026-11-07T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Palm Coast marketing?',
        answer: 'Yes. Palm Coast is a distinct market from Daytona Beach or Volusia County — dual demographics, rapid new construction, neighborhood-by-neighborhood map pack proximity. We serve the full Flagler County coast including Flagler Beach, and we build Palm Coast-specific campaigns, not repurposed Daytona playbooks.',
      },
      {
        question: 'What industries do you serve in Palm Coast?',
        answer: "Healthcare and dental, home services (HVAC, plumbing, landscaping, pools), real estate, restaurants, and professional services. The new-construction pipeline here creates ongoing demand across all of these categories as new residents run their first round of 'near me' searches.",
      },
      {
        question: 'How quickly can I see results?',
        answer: "Palm Coast's lower competition density compared to Orlando or Jacksonville means fundamentals move faster. Most businesses see Google Business Profile improvement within 30–60 days. Map pack rankings in low-competition categories typically improve within 60–90 days. New-construction demand means early movers compound their advantage — new residents pick a provider and often stay loyal.",
      },
    ],
    uniqueSellingPoints: [
      { title: 'Growth Market Positioning', description: 'Capturing market share in one of Florida fastest-growing regions.' },
      { title: 'Dual Demographic Expertise', description: 'Marketing to both retirees and young families effectively.' },
      { title: 'Real Estate Focus', description: 'New construction and relocation marketing expertise.' }
    ],
    localContent: palmCoastLocalContent,
  },
  {
    id: 'new-smyrna-beach',
    slug: 'new-smyrna-beach',
    city: 'New Smyrna Beach',
    region: 'Volusia County',
    tagline: 'Surf Culture & Beach Lifestyle',
    description: 'Digital marketing for New Smyrna Beach businesses that need to reach two crowds: visitors searching from the beach and residents who live here all year. Local SEO, content marketing, and AI search visibility, month to month.',
    features: ['Surf Culture', 'Arts Community', 'Beach Tourism', 'Historic Downtown'],
    services: ['Local SEO', 'Tourism Marketing', 'Restaurant Marketing', 'Event Promotion'],
    neighborhoods: ['Coronado Beach', 'Canal Street', 'Venetian Bay', 'Sugar Mill Ruins'],
    nearbyAreas: ['Edgewater', 'Port Orange', 'Oak Hill'],
    coordinates: { latitude: '29.0258', longitude: '-80.9270' },
    seo: {
      metaTitle: 'Digital Marketing in New Smyrna Beach, FL',
      metaDescription: 'Affordable digital marketing in New Smyrna Beach: local SEO, content marketing, and AI search for restaurants, home services, and practices. Month to month.',
      keywords: ['digital marketing New Smyrna Beach', 'digital marketing agency New Smyrna Beach', 'affordable digital marketing New Smyrna Beach', 'content marketing New Smyrna Beach', 'NSB SEO']
    },
    heroHeadline: 'Digital Marketing & Local SEO',
    heroTagline: 'for New Smyrna Beach Businesses',
    supplementalCopy: `Local SEO and digital marketing services in New Smyrna Beach are provided by AIO Growth SEO, based up the road in Daytona Beach. The work covers Google Business Profile management, local SEO, content marketing, and AI search visibility for restaurants, home services, medical and dental practices, and professional services across New Smyrna Beach and southeast Volusia County. Most businesses start with a one-time install at ${installOffer.priceRange}. Done-for-you runs ${geoOffer.build} to build plus ${geoOffer.monthly.replace('/mo', '')} a month.`,
    faqSchema: true,
    dateModified: '2026-12-27T10:00:00Z',
    faqs: [
      {
        question: 'Do you work with businesses in New Smyrna Beach?',
        answer: 'Yes. We serve the whole Volusia and Flagler coast from our base in Daytona Beach. New Smyrna gets its own plan, because the visitor searches around Flagler Avenue behave differently from the year-round market on Canal Street and State Road 44.',
      },
      {
        question: 'How much does digital marketing cost for a small business in New Smyrna Beach?',
        answer: 'It depends on how many services you sell, how many towns you cover, and how much of the foundation is already done. Our monthly plans and setup prices are published on our [pricing page](/pricing), so you can see the number before you talk to us.',
      },
      {
        question: 'What does a digital marketing agency do for a small business?',
        answer: 'It handles the work that gets you found and contacted: your Google Business Profile, your website pages, your reviews and listings, your content, and the tracking that shows which of those led to calls. Some agencies focus on ads, social media, or web design instead, so ask what most of the monthly hours go toward.',
      },
      {
        question: 'Can I do digital marketing with no money?',
        answer: 'You can start with none. Claim your Google Business Profile, keep your hours right, add real photos, ask for reviews, and answer common customer questions on your website. Paying for help makes sense when you run out of time or your results level off.',
      },
      {
        question: 'What industries do you serve in New Smyrna Beach?',
        answer: 'Restaurants and hospitality, home services such as HVAC, plumbing, and roofing, medical and dental practices, real estate, surf and beach retail, and professional services.',
      },
      {
        question: 'How quickly can I see results?',
        answer: 'Across our work we are seeing page one in 45 to 60 days, with many terms in the top 30. Results are measured, never promised. Profile fixes tend to show up before new content does.',
      },
    ],
    uniqueSellingPoints: [
      { title: 'Surf Culture Marketing', description: 'Authentic marketing for the surf and beach lifestyle community.' },
      { title: 'Arts & Culture Focus', description: 'Connecting with the creative community and art scene.' },
      { title: 'Tourism Know-How', description: 'Seasonal marketing for beach tourism and vacation rentals.' }
    ],
    localContent: newSmyrnaBeachLocalContent,
  },
  {
    id: 'debary',
    slug: 'debary',
    city: 'DeBary',
    region: 'Volusia County',
    tagline: 'West Volusia Business Hub',
    description: 'DeBary serves as a hub for West Volusia County with easy access to Orlando. Our marketing connects local businesses with both local residents and Orlando commuters.',
    features: ['Orlando Commuters', 'SunRail Access', 'Growing Retail', 'Nature Recreation'],
    services: ['Local SEO', 'B2B Marketing', 'Service Area Marketing', 'Google Ads'],
    neighborhoods: ['Glen Abbey', 'DeBary Plantation', 'River Oaks', 'Riviera Bella'],
    nearbyAreas: ['Deltona', 'Orange City', 'Sanford', 'Lake Mary', 'DeLand'],
    coordinates: { latitude: '28.8831', longitude: '-81.3086' },
    seo: {
      metaTitle: 'Local SEO for DeBary & West Volusia',
      metaDescription: 'DeBary\'s Orlando commuter base and SunRail access make it a growing market. We help West Volusia service businesses rank where it counts.',
      keywords: ['DeBary digital marketing', 'DeBary SEO', 'West Volusia marketing', 'DeBary business marketing']
    },
    uniqueSellingPoints: [
      { title: 'Commuter Market Access', description: 'Reaching Orlando workers who live in West Volusia.' },
      { title: 'SunRail Corridor', description: 'Marketing to the growing transit-oriented community.' },
      { title: 'Nature Recreation', description: 'Outdoor lifestyle marketing for eco-tourism and recreation.' }
    ]
  },
  {
    id: 'sanford',
    slug: 'sanford',
    city: 'Sanford',
    region: 'Seminole County',
    tagline: 'Historic Downtown Revival',
    description: 'Sanford Historic Downtown district is experiencing a revival with new restaurants, shops, and businesses. Our marketing captures the charm and growth of this emerging market.',
    features: ['Historic Downtown', 'Craft Breweries', 'Antique Shops', 'Waterfront Living'],
    services: ['Local SEO', 'Restaurant Marketing', 'Retail Marketing', 'Event Marketing'],
    neighborhoods: ['Historic Downtown', 'Lake Mary Boulevard', 'Sanford Town Center', 'Mayfair'],
    nearbyAreas: ['Lake Mary', 'Longwood', 'Winter Springs', 'DeBary'],
    coordinates: { latitude: '28.8001', longitude: '-81.2731' },
    seo: {
      metaTitle: 'Local SEO Services in Sanford, Florida',
      metaDescription: 'Local SEO for Sanford businesses — historic downtown, SunRail corridor, and the I-4 growth market. 45 minutes from Daytona Beach. We know Central Florida and we\'re building here.',
      keywords: ['Sanford SEO', 'Sanford marketing', 'Sanford digital marketing', 'downtown Sanford marketing']
    },
    heroHeadline: 'Local SEO & Digital Marketing',
    heroTagline: 'for Sanford, Florida',
    datePublished: '2026-10-11T10:00:00Z',
    dateModified: '2026-10-11T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Sanford marketing?',
        answer: "Yes. Sanford is 45 minutes from our base in Daytona Beach and is our primary Central Florida expansion market. We know the difference between the historic downtown market and the US-17-92 commercial corridor — they search differently, compete differently, and need different strategies. We're building real local expertise here, not templating a Volusia playbook onto a new city.",
      },
      {
        question: 'What industries do you serve in Sanford?',
        answer: "Restaurants, craft breweries, and hospitality in the historic district; HVAC, plumbing, and home services across the residential market; medical and dental practices; professional services including legal and financial; and retail along the French Avenue corridor. The SunRail station also creates opportunity for commuter-facing service businesses that want to reach the Orlando professional commuting to Sanford.",
      },
      {
        question: 'How quickly can I see results?',
        answer: "Sanford's Google Business Profile competition is thinner than Orlando proper, which means the fundamentals move faster. Most businesses see map pack improvement within 60–90 days. The historic downtown specifically has relatively few optimized profiles in many categories — early movers here build an advantage that's hard to dislodge once established.",
      },
    ],
    preFaqSection: {
      heading: 'What Local SEO Costs in Sanford',
      body: localSeoPublishedPricingBody(
        'Sanford sits in a mid-competition zone, more competitive than Flagler Beach or Holly Hill, less competitive than downtown Orlando. Downtown restaurant and hospitality businesses often need less content depth than service businesses competing across multiple Seminole and Volusia zip codes.'
      ),
    },
    uniqueSellingPoints: [
      { title: 'Downtown Revival', description: 'Marketing for the growing historic district renaissance.' },
      { title: 'Craft Beverage Scene', description: 'Expertise in brewery and restaurant marketing.' },
      { title: 'Waterfront Positioning', description: 'Leveraging Lake Monroe for lifestyle marketing.' }
    ],
    localContent: sanfordLocalContent,
  },
  {
    id: 'altamonte-springs',
    slug: 'altamonte-springs',
    city: 'Altamonte Springs',
    region: 'Central Florida',
    tagline: 'I-4 Corridor Suburban Market',
    description:
      "Local SEO for Altamonte Springs businesses — one of the I-4 corridor's most searched suburban markets, 30 minutes from Daytona Beach via Sanford. We are expanding here now.",
    features: ['SunRail Node', 'AdventHealth Corridor', 'SR-436 Commercial', 'Crane\'s Roost'],
    services: ['Local SEO', 'GEO Optimization', 'Google Business Profile', 'Content Marketing'],
    neighborhoods: ['Altamonte Mall corridor', 'AdventHealth Altamonte', "Crane's Roost", 'SR-436'],
    nearbyAreas: ['Sanford', 'Daytona Beach', 'Central Florida'],
    coordinates: { latitude: '28.6611', longitude: '-81.3656' },
    seo: {
      metaTitle: 'Local SEO Services in Altamonte Springs, Florida',
      metaDescription:
        "Local SEO for Altamonte Springs businesses — one of the I-4 corridor's most searched suburban markets, 30 minutes from Daytona Beach via Sanford. We are expanding here now.",
      keywords: [
        'Altamonte Springs SEO',
        'Altamonte Springs marketing',
        'Altamonte Springs local SEO',
        'Seminole County SEO',
        'I-4 corridor SEO',
      ],
    },
    heroHeadline: 'Local SEO & Digital Marketing',
    heroTagline: 'for Altamonte Springs, Florida',
    datePublished: '2026-10-28T10:00:00Z',
    dateModified: '2026-10-28T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Altamonte Springs marketing?',
        answer:
          'Yes. Altamonte Springs is part of our Central Florida expansion — we are building local expertise here the same way we built it in Volusia County. We know the AdventHealth corridor, the Altamonte Mall commercial strip, and the difference between competing for Sanford searches versus Altamonte-specific ones. Our base in Daytona Beach connects to Altamonte Springs via Sanford on the SunRail corridor, and we treat this as a real market, not a programmatic city page.',
      },
      {
        question: 'What industries do you serve in Altamonte Springs?',
        answer:
          'Healthcare and dental practices, home services including HVAC, plumbing, electrical, and landscaping, legal and financial services, restaurants and hospitality, retail, and professional services. The combination of hospital proximity, SunRail commuter traffic, and a large residential base creates sustained demand across all of these categories year-round.',
      },
      {
        question: 'How quickly can I see results?',
        answer:
          'Google Business Profile improvements typically show within 30-60 days. Map pack movement in Altamonte Springs mid-competition categories usually follows within 60-90 days. The early-mover advantage here is real — there are fewer fully optimized profiles in most categories than you would face in Orlando proper, which means a focused program can take and hold map pack positions faster than the competitive density might suggest.',
      },
    ],
    preFaqSection: {
      heading: 'What Local SEO Costs in Altamonte Springs',
      body: localSeoPublishedPricingBody(
        'Altamonte Springs is a mid-to-high competition market, more competitive than Sanford or DeLand, less than downtown Orlando. Medical, dental, and legal practices in the AdventHealth corridor win on content depth and credibility, not a metro Orlando rate card.'
      ),
    },
    uniqueSellingPoints: [
      {
        title: 'SunRail and I-4 Geography',
        description: 'Rank for the Altamonte-specific searches between Sanford and Orlando, not a generic metro playbook.',
      },
      {
        title: 'AdventHealth Corridor',
        description: 'Medical, dental, and professional practices near the hospital already have demand — they need local visibility.',
      },
      {
        title: 'Early-Mover GEO',
        description: 'AI answers for Altamonte Springs still pull from a thin pool. Structured local content fills it first.',
      },
    ],
    localContent: altamonteSpringsLocalContent,
  },
  {
    id: 'holly-hill',
    slug: 'holly-hill',
    city: 'Holly Hill',
    region: 'Volusia County',
    tagline: 'Small-Town Local Marketing',
    description: 'Holly Hill digital marketing for neighborhood businesses serving families and retirees in Volusia County. We help restaurants, medical practices, home services, and small retail connect with the community that already trusts local operators.',
    features: ['Affordable Market', 'Daytona Adjacent', 'Small Business Focus', 'Working Class'],
    services: ['Local SEO', 'Budget Marketing', 'Small Business Services', 'Lead Generation'],
    neighborhoods: ['Riverside', 'Nova Road Corridor', 'Downtown Holly Hill'],
    nearbyAreas: ['Daytona Beach', 'Ormond Beach', 'South Daytona'],
    coordinates: { latitude: '29.2438', longitude: '-81.0406' },
    seo: {
      metaTitle: 'Local SEO Services in Holly Hill, Florida',
      metaDescription: 'Holly Hill is a tight-knit Volusia community with loyal local buyers. We help restaurants, medical practices, and home services get found.',
      keywords: ['holly hill digital marketing', 'Holly Hill digital marketing', 'Holly Hill SEO', 'Holly Hill marketing', 'Volusia County small business marketing']
    },
    heroHeadline: 'Local SEO & Digital Marketing',
    heroTagline: 'for Holly Hill, Florida',
    supplementalCopy: 'Holly Hill digital marketing should speak to families and retirees in a close-knit community, not copy a metro-wide Daytona playbook. When you need broader search coverage across the beach market, work with our Daytona Beach SEO company on the homepage for Volusia-wide visibility.',
    dateModified: '2026-09-22T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Holly Hill marketing?',
        answer: "Yes. Holly Hill is a small market wedged between Daytona Beach and Ormond Beach — which means less competition and a faster path to the map pack than you'd have in either of those larger markets. We're ten minutes away in Daytona Beach and we know the difference between the Nova Road corridor, the Riverside Drive market, and the US-1 strip.",
      },
      {
        question: 'What industries do you serve in Holly Hill?',
        answer: "Auto repair and marine service, HVAC and home services, family medical and dental practices, local restaurants and diners, and small retail. Businesses that serve the neighborhood rather than the tourist strip are exactly who we're built for.",
      },
      {
        question: 'How quickly can I see results?',
        answer: "Holly Hill's low competition is an advantage here. Most businesses see Google Business Profile gains within 30–45 days and map pack movement within 60–90 days. The fundamentals that take 6 months in Daytona often take 3 in Holly Hill — you're competing against fewer optimized profiles.",
      },
    ],
    preFaqSection: {
      heading: 'What Does Local SEO Cost in Holly Hill?',
      body: localSeoPublishedPricingBody(
        'Holly Hill is a small market and should be priced like one. Most businesses here need the fundamentals: a fully built-out Google Business Profile, citation consistency, review generation, and a website that clearly states what you do and where, not a national enterprise campaign. For auto repair and restaurants, that is usually enough to take the map pack position and keep it.'
      ),
    },
    uniqueSellingPoints: [
      { title: 'Value-Focused Marketing', description: 'Reaching budget-conscious consumers effectively.' },
      { title: 'Small Business Expertise', description: 'Affordable marketing solutions for local businesses.' },
      { title: 'Daytona Spillover', description: 'Capturing overflow traffic from Daytona Beach.' }
    ],
    localContent: hollyHillLocalContent,
  },
  {
    id: 'deland',
    slug: 'deland',
    city: 'DeLand',
    region: 'Volusia County',
    tagline: "West Volusia's Main Street Market",
    description:
      "DeLand is West Volusia's hub — the county seat, a nationally recognized Main Street downtown, and a university town with Stetson at its core. We help downtown shops, trades, and professional practices win the year-round local search market that the beach towns don't have.",
    features: ['Historic Downtown', 'Stetson University', 'Main Street Destination', 'Inland Growth'],
    services: ['Local SEO', 'Google Business Profile', 'GEO Optimization', 'Content Marketing'],
    neighborhoods: ['Downtown DeLand', 'Stetson University area', 'Victoria Park'],
    nearbyAreas: ['Deltona', 'Orange City', 'Daytona Beach', 'DeBary'],
    coordinates: { latitude: '29.0283', longitude: '-81.3031' },
    seo: {
      metaTitle: 'Local SEO Services in DeLand, Florida',
      metaDescription:
        'Local SEO for DeLand and West Volusia. Downtown destination searches, Stetson season, and map-pack fundamentals for shops, trades, and professional practices.',
      keywords: [
        'local SEO services DeLand Florida',
        'DeLand SEO',
        'DeLand marketing',
        'West Volusia SEO',
        'DeLand local SEO',
      ],
    },
    dateModified: '2026-10-21T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in DeLand marketing?',
        answer:
          'Yes. DeLand is one of our West Volusia markets and a genuinely different search environment than the coast. Downtown destination searches, Stetson\'s academic calendar, and the inland growth corridor along Victoria Park each produce distinct search patterns. We build for the actual DeLand market, not a repurposed Daytona Beach playbook.',
      },
      {
        question: 'What industries do you serve in DeLand?',
        answer:
          'Downtown retail, restaurants, breweries, and galleries; HVAC, plumbing, and home services for DeLand\'s mix of historic and new construction; healthcare and dental practices; legal and professional services; and real estate. The university presence creates consistent demand across student services, housing, food, and healthcare that doesn\'t exist in beach markets.',
      },
      {
        question: 'How quickly can I see results?',
        answer:
          'DeLand\'s lower competition is an advantage. Most businesses see Google Business Profile improvement within 30-45 days and map pack movement within 60 days. Downtown categories with few optimized profiles can move faster. The August-September window before the Stetson fall semester is worth targeting specifically - profiles tuned before student arrival capture that first-discovery wave every year.',
      },
    ],
    preFaqSection: {
      heading: 'What Local SEO Costs in DeLand',
      body: localSeoPublishedPricingBody(
        'DeLand is a lower-competition market than Daytona Beach or even Ormond Beach, which means the fundamentals move faster. Downtown businesses with foot-traffic intent (restaurants, galleries, boutiques) often need less content depth because destination search volume here is genuinely winnable. The Stetson calendar adds a seasonal layer: businesses that update their profiles and content in July and August before the fall reset consistently outperform those that do not.'
      ),
    },
    uniqueSellingPoints: [
      { title: 'Main Street Destination Search', description: 'Rank for the downtown DeLand queries that drive real foot traffic from Deltona, Orange City, and beyond.' },
      { title: 'University-Season Playbook', description: 'Capture the August reset of students and parents searching for housing, food, healthcare, and auto repair.' },
      { title: 'West Volusia Growth', description: 'Get in front of new Victoria Park and 44-corridor households before they pick a favorite.' },
    ],
    localContent: delandLocalContent,
  },
  {
    id: 'flagler-beach',
    slug: 'flagler-beach',
    city: 'Flagler Beach',
    region: 'Flagler County',
    tagline: 'Old Florida, Found Online',
    description:
      'Flagler Beach is deliberately small — independent restaurants, surf shops, charters, and service businesses with no franchise SEO budgets crowding the map pack. We help you own local search on A1A and pull Friday-night demand from Palm Coast.',
    features: ['A1A Corridor', 'Independent Businesses', 'Surf & Pier Culture', 'Palm Coast Spillover'],
    services: ['Local SEO', 'Google Business Profile', 'GEO Optimization', 'Review Generation'],
    neighborhoods: ['A1A Oceanfront', 'Downtown Flagler Beach', 'South Flagler'],
    nearbyAreas: ['Palm Coast', 'Ormond Beach', 'Daytona Beach'],
    coordinates: { latitude: '29.4750', longitude: '-81.1270' },
    seo: {
      metaTitle: 'Local SEO Services in Flagler Beach, Florida',
      metaDescription:
        'Local SEO for Flagler Beach businesses — surf shops, restaurants, vacation rentals, and home services. Small market, low competition, fast results.',
      keywords: [
        'local SEO services Flagler Beach Florida',
        'Flagler Beach SEO',
        'Flagler Beach marketing',
        'Flagler County SEO',
        'A1A local SEO',
      ],
    },
    heroHeadline: 'Local SEO & Digital Marketing',
    heroTagline: 'for Flagler Beach, Florida',
    dateModified: '2026-11-07T10:00:00Z',
    faqs: [
      {
        question: 'Do you specialize in Flagler Beach marketing?',
        answer: 'Yes. Flagler Beach is a small, distinct market — a coastal town with a different character than [Palm Coast](/areas-we-serve/palm-coast) to the north or [Ormond Beach](/areas-we-serve/ormond-beach) to the south. The visitor economy on A1A runs on different search patterns than the year-round local market, and we build for both. We serve Flagler Beach as part of our broader Volusia and Flagler County coverage.',
      },
      {
        question: 'What industries do you serve in Flagler Beach?',
        answer: 'Surf shops and water sports retailers, vacation rentals and beach lodging, restaurants and seafood, home services (HVAC, plumbing, electrical), and professional services. Seasonal businesses in Flagler Beach especially benefit from pre-season [local SEO](/services/local-seo) — ranking before tourist traffic peaks means you capture the demand instead of your competitors.',
      },
      {
        question: 'How quickly can I see results?',
        answer: "Flagler Beach's low competition is an advantage. Most businesses see [Google Business Profile](/blog/google-business-profile-optimization-daytona) improvement within 30 days and map pack movement within 45–60 days. The small number of optimized profiles in most categories means the fundamentals alone can win the map pack here.",
      },
    ],
    preFaqSection: {
      heading: 'What Local SEO Costs in Flagler Beach',
      body: localSeoPublishedPricingBody(
        'Flagler Beach is a small market. Most businesses here compete against a handful of local operators and a few regional chains, not the deep field you would face in Daytona Beach or even [Palm Coast](/areas-we-serve/palm-coast). Surf-adjacent retail, vacation rentals, and seasonal restaurants can often win with less content depth, because the search volume is concentrated and local buyers make decisions fast.'
      ),
    },
    uniqueSellingPoints: [
      { title: 'Independent Map Pack', description: 'No franchise SEO budgets to fight — a complete profile and steady reviews can put you first in category.' },
      { title: 'A1A + Palm Coast Coverage', description: 'Rank for same-hour visitor searches on A1A and Friday-night demand from 90,000+ Palm Coast residents.' },
      { title: 'Storm-Season Ready', description: 'Home-services profiles prepped before June so roof, tree, and restoration searches go to you, not whoever ranked last year.' },
    ],
    localContent: flaglerBeachLocalContent,
  },
  {
    id: 'central-florida',
    slug: 'central-florida',
    city: 'Central Florida',
    region: 'Central Florida',
    tagline: 'Volusia to the I-4 Corridor',
    description:
      'Local SEO and GEO optimization for Central Florida businesses — from Volusia and Flagler Counties into Orlando, Seminole, and Lake Counties. We help local businesses rank where their customers are searching.',
    features: ['I-4 Corridor', 'Volusia & Flagler Core', 'Seminole County', 'Orlando Metro'],
    services: ['Local SEO', 'GEO Optimization', 'Local Lead Generation', 'Agentic SEO'],
    neighborhoods: ['Sanford', 'Daytona Beach', 'I-4 Corridor'],
    nearbyAreas: ['Sanford', 'Daytona Beach', 'DeBary'],
    coordinates: { latitude: '28.7000', longitude: '-81.3000' },
    seo: {
      metaTitle: 'Local SEO for Central Florida Businesses',
      metaDescription:
        'Local SEO and GEO optimization for Central Florida businesses — from Volusia and Flagler Counties into Orlando, Seminole, and Lake Counties. We help local businesses rank where their customers are searching.',
      keywords: [
        'Central Florida SEO',
        'Central Florida local SEO',
        'I-4 corridor SEO',
        'Orlando area SEO',
      ],
    },
    uniqueSellingPoints: [
      {
        title: 'Coast-to-corridor coverage',
        description: 'Built in Volusia and Flagler, expanding along I-4 into Seminole and Orange.',
      },
      {
        title: 'Real city pages',
        description: 'City-by-city content, not templated swaps.',
      },
      {
        title: 'GEO included',
        description: 'Cited in AI answers, not just the map pack.',
      },
    ],
    heroHeadline: 'Local SEO for Central Florida',
    datePublished: '2026-09-26T10:00:00Z',
    dateModified: '2026-10-23T10:00:00Z',
  },
];

export const getLocationBySlug = (slug: string): Location | undefined => {
  return locations.find((location) => location.slug === slug);
};


export function buildLocationMetadata(slug: string): Metadata {
  const location = getLocationBySlug(slug);
  if (!location) {
    return { title: 'Location Not Found' };
  }
  const url = `https://aiogrowthseo.com/areas-we-serve/${slug}`;
  const hideFromSearch = slug === 'debary';
  return {
    title: location.seo.metaTitle,
    description: location.seo.metaDescription,
    keywords: location.seo.keywords,
    robots: hideFromSearch
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title: location.seo.metaTitle,
      description: location.seo.metaDescription,
      url,
      type: 'website',
      siteName: 'AIO Growth SEO',
    },
    twitter: {
      card: 'summary_large_image',
      title: location.seo.metaTitle,
      description: location.seo.metaDescription,
    },
  };
}
