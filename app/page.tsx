import { Metadata } from 'next';
import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import LocalBusinessSchema from '../components/schema/LocalBusinessSchema';
import PreferredSourceButton from '../components/PreferredSourceButton';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  Stethoscope,
  Scale,
  Building2,
  Briefcase,
  UtensilsCrossed,
  ShoppingBag,
  Car,
  ArrowRight,
  MapPin,
  CheckCircle
} from "lucide-react";

export const metadata: Metadata = {
  title: 'Daytona Beach SEO & AI Search | AIO Growth SEO',
  description: 'Daytona Beach SEO for Volusia and Flagler service businesses. Show up in Google, the map pack, and AI answers. Month-to-month, no contracts.',
  keywords: ['Daytona Beach SEO', 'Daytona Beach search engine optimization', 'Central Florida SEO', 'Volusia County digital marketing', 'Flagler County SEO', 'local SEO', 'psychology-driven marketing'],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://aiogrowthseo.com',
  },
  openGraph: {
    title: 'Daytona Beach SEO & AI Search | AIO Growth SEO',
    description: 'Daytona Beach SEO for Volusia and Flagler Counties. Local SEO, GEO optimization, lead generation, and measurable growth.',
    type: 'website',
    url: 'https://aiogrowthseo.com',
  },
};

const industries = [
  {
    icon: Home,
    title: "Home Services",
    description: "HVAC, plumbing, roofing, landscaping, and contractors serving Central Florida homeowners.",
    href: "/industries/home-services",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    description: "Medical practices, dental offices, chiropractors, and wellness providers in Volusia & Flagler.",
    href: "/industries/healthcare",
    color: "from-green-500 to-green-600"
  },
  {
    icon: Scale,
    title: "Legal Services",
    description: "Law firms and attorneys building their practice through local search dominance.",
    href: "/industries/legal-services",
    color: "from-slate-600 to-slate-700"
  },
  {
    icon: Building2,
    title: "Real Estate",
    description: "Realtors, property managers, and real estate agencies in Central Florida's growing market.",
    href: "/industries/real-estate",
    color: "from-amber-500 to-amber-600"
  },
  {
    icon: Briefcase,
    title: "Professional Services",
    description: "Accountants, consultants, financial advisors, and B2B service providers.",
    href: "/industries/professional-services",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants & Hospitality",
    description: "Restaurants, hotels, and hospitality businesses serving tourists and locals alike.",
    href: "/industries/restaurants-hospitality",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: ShoppingBag,
    title: "E-commerce & Retail",
    description: "Online stores and local retailers expanding their digital presence.",
    href: "/industries/ecommerce",
    color: "from-fuchsia-500 to-purple-600"
  },
  {
    icon: Car,
    title: "Automotive Services",
    description: "Auto repair shops, dealerships, and automotive service providers.",
    href: "/industries/automotive-services",
    color: "from-red-500 to-red-600"
  }
];

const localMarkets = [
  { name: "Daytona Beach", href: "/areas-we-serve/daytona-beach", highlight: true },
  { name: "Ormond Beach", href: "/areas-we-serve/ormond-beach" },
  { name: "Port Orange", href: "/areas-we-serve/port-orange" },
  { name: "Palm Coast", href: "/areas-we-serve/palm-coast" },
  { name: "New Smyrna Beach", href: "/areas-we-serve/new-smyrna-beach" },
  { name: "DeBary", href: "/areas-we-serve/debary" },
  { name: "Sanford", href: "/areas-we-serve/sanford" },
  { name: "Holly Hill", href: "/areas-we-serve/holly-hill" }
];

export default function HomePage() {
  return (
    <>
      <LocalBusinessSchema />
      <HeroSection />
      <section id="services">
        <ServicesSection />
      </section>

      {/* Daytona Beach SEO: head-term section, owner of "daytona beach seo" */}
      <section id="daytona-beach-seo" className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">What </span>
            <span className="gradient-text">Daytona Beach SEO</span>
            <span className="text-foreground"> Involves</span>
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              Daytona Beach SEO is the work of getting a local business found when people nearby search
              for what it sells. That means three places at once: the Google map pack, the regular
              results below it, and the answers people now read in ChatGPT, Perplexity, and Google&apos;s
              AI Overviews. All three read many of the same things, so we treat them as one job.
            </p>
            <p>
              This market has its own habits. Beachside restaurants, hotels, and shops live on visitor
              searches that jump around Speedweeks, Bike Week, spring break, and Biketoberfest. A plumber
              or dentist on the mainland depends on residents who search all year. Good search engine
              optimization in Daytona Beach starts by working out which of those two customers pays your
              bills.
            </p>
          </div>

          <h3 className="text-2xl font-bold mt-12 mb-4">What does SEO actually do for a local business?</h3>
          <ul className="space-y-4 text-lg text-muted-foreground">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">Google Business Profile.</strong> Categories, services, hours, photos, and reviews, so you can compete for the map pack.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">Service and town pages.</strong> One clear page for each thing you sell and each place you truly serve.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">Technical fixes.</strong> A site that loads fast on a phone and that search engines can read without guessing.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">Outside proof.</strong> Matching listings, local mentions, and a steady flow of real reviews.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">AI visibility.</strong> Checking what AI tools say when someone asks who to hire, then fixing what they read.</span>
            </li>
          </ul>
          <p className="text-lg text-muted-foreground leading-relaxed mt-6">
            For the full job list, read{' '}
            <Link href="/blog/what-does-an-seo-company-do" className="text-primary underline hover:text-primary/80">
              what an SEO company does
            </Link>
            .
          </p>

          <h3 className="text-2xl font-bold mt-12 mb-4">How much should you expect to pay for SEO in Daytona Beach?</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            It depends on how many services you sell, how many towns you need to cover, and the shape your
            site is in today. We publish our prices, and we explain what moves the number in our guide to{' '}
            <Link href="/blog/how-much-does-local-seo-cost-daytona-beach" className="text-primary underline hover:text-primary/80">
              what local SEO costs in Daytona Beach
            </Link>
            .
          </p>

          <h3 className="text-2xl font-bold mt-12 mb-4">How do you choose who does it?</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ask what gets done each month, how it is measured, and who owns the accounts if you leave. If
            you are still building a list, we put the local options side by side, ourselves included, in an{' '}
            <Link href="/blog/best-seo-companies-daytona-beach" className="text-primary underline hover:text-primary/80">
              honest comparison of Daytona Beach SEO companies
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Industries We Know
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">SEO for </span>
              <span className="gradient-text">Your Industry</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We understand the unique challenges and opportunities in Central Florida's key industries.
              Specialized strategies that speak your customers' language.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => {
              const IconComponent = industry.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
                  <CardHeader className="pb-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${industry.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{industry.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {industry.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link href={industry.href}>
                      <Button variant="ghost" size="sm" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                        Learn More<span className="sr-only"> about {industry.title} marketing</span>
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/industries">
              <Button variant="outline" size="lg" className="px-8">
                View All Industries
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Local Markets Section */}
      <section id="local-markets" className="py-24 bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                <MapPin className="w-4 h-4 mr-2" />
                Local Market Knowledge
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-foreground">Serving </span>
                <span className="gradient-text">Volusia & Flagler</span>
                <span className="text-foreground"> Counties</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                From the beaches of Daytona to the historic streets of Sanford, we understand what drives
                local customers in Central Florida. Market-specific strategies that resonate with your community.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Every market here runs on one core service, our{' '}
                <Link href="/services/local-seo" className="text-primary underline hover:text-primary/80">
                  local SEO service in Daytona Beach
                </Link>
                , where AIO Growth is based.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Deep understanding of local search patterns</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Tourism and seasonal search planning</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Community-focused content strategies</span>
                </div>
              </div>

              <Link href="/areas-we-serve">
                <Button variant="hero" size="lg" className="px-8">
                  View All Service Areas
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {localMarkets.map((market, index) => (
                <Link key={index} href={market.href}>
                  <Card className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer ${market.highlight ? 'border-primary bg-primary/5' : ''}`}>
                    <CardContent className="p-4 flex items-center gap-3">
                      <MapPin className={`w-5 h-5 ${market.highlight ? 'text-primary' : 'text-muted-foreground'} group-hover:text-primary transition-colors`} />
                      <span className={`font-medium ${market.highlight ? 'text-primary' : 'text-foreground'} group-hover:text-primary transition-colors`}>
                        {market.name}
                      </span>
                      <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="results">
        <TestimonialsSection />
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 flex justify-center">
          <PreferredSourceButton />
        </div>
      </section>
    </>
  );
}
