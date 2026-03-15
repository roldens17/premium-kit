export type NicheSlug =
  | 'plumbing'
  | 'hvac'
  | 'roofing'
  | 'landscaping'
  | 'cleaning'
  | 'electrician'
  | 'handyman'
  | 'pest-control'
  | 'moving'
  | 'pressure-washing';

export interface BusinessContent {
  name: string;
  tagline: string;
  phone: string;
  email: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface ServiceItemContent {
  title: string;
  description: string;
}

export interface ServicesContent {
  title: string;
  items: [
    ServiceItemContent,
    ServiceItemContent,
    ServiceItemContent,
    ServiceItemContent,
    ServiceItemContent,
    ServiceItemContent,
  ];
}

export interface AboutContent {
  title: string;
  description: string;
}

export interface TestimonialContent {
  name: string;
  quote: string;
}

export interface FAQItemContent {
  question: string;
  answer: string;
}

export interface CTAContent {
  headline: string;
  subheadline: string;
  buttonText: string;
}

export interface ServiceAreaContent {
  title: string;
  description: string;
}

export interface NicheImageConfig {
  heroImage: string;
  serviceImages: [string, string, string, string, string, string];
  galleryImages: [string, string, string, string];
}

export interface NicheContent {
  business: BusinessContent;
  hero: HeroContent;
  services: ServicesContent;
  about: AboutContent;
  testimonials: [TestimonialContent, TestimonialContent, TestimonialContent];
  faq: [FAQItemContent, FAQItemContent, FAQItemContent, FAQItemContent, FAQItemContent];
  cta: CTAContent;
  serviceArea: ServiceAreaContent;
  heroImage: NicheImageConfig['heroImage'];
  serviceImages: NicheImageConfig['serviceImages'];
  galleryImages: NicheImageConfig['galleryImages'];
}
