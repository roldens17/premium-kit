import { CONTENT_REGISTRY } from './registry';
import type { NicheSlug } from './types';

const defaultSocial = {
  facebook: '#',
  twitter: '#',
  instagram: '#',
  linkedin: '#',
} as const;

const defaultStats = {
  yearsInBusiness: '15+',
  happyCustomers: '2,500+',
  rating: '4.9',
  reviewCount: '250+',
} as const;

const serviceAreaNames = {
  plumbing: [
    'Central District',
    'North Ridge',
    'Oak Park',
    'Westfield',
    'Eastbrook',
    'Maple Heights',
    'River Glen',
    'South Point',
    'Pine Terrace',
    'Stone Creek',
    'Brookside',
    'Lakeside',
  ],
  hvac: [
    'Hillcrest',
    'Cedar Park',
    'Northgate',
    'Westhaven',
    'Spring Hollow',
    'Briarwood',
    'Fairview',
    'Meadow Run',
    'Southridge',
    'Parkview',
    'Red Oak',
    'Willow Bend',
  ],
  roofing: [
    'Summit Park',
    'Canyon View',
    'Fox Run',
    'Lake Terrace',
    'Highland Grove',
    'Timber Ridge',
    'Stonebridge',
    'Westbrook',
    'Northfield',
    'Pinecrest',
    'Brook Hollow',
    'Silver Lake',
  ],
  landscaping: [
    'Garden Oaks',
    'Elm Grove',
    'Willow Creek',
    'Rosemont',
    'South Meadow',
    'Arbor Hills',
    'Creekside',
    'Greenfield',
    'Fox Hollow',
    'Briar Glen',
    'West Garden',
    'Sunnybrook',
  ],
  cleaning: [
    'Midtown',
    'Harbor Point',
    'South End',
    'River Park',
    'North Hills',
    'Crestwood',
    'Oakmont',
    'Belleview',
    'Westlake',
    'Glenwood',
    'Brookhaven',
    'East Point',
  ],
  electrician: [
    'Copper Creek',
    'Northview',
    'South Creek',
    'West Arbor',
    'Lakeshore',
    'Oak Ridge',
    'Grandview',
    'Maple Run',
    'Clearwater',
    'High Point',
    'Park Glen',
    'Stone Mill',
  ],
  handyman: [
    'Old Town',
    'Cedar Hills',
    'Westbrook',
    'Fair Oaks',
    'Northwood',
    'Briarcliff',
    'Pine Meadows',
    'Brookfield',
    'Southview',
    'Heritage Park',
    'Woodland',
    'East Grove',
  ],
  'pest-control': [
    'Palm Court',
    'Bay Vista',
    'Spring Lake',
    'Orange Grove',
    'West Bay',
    'North Point',
    'Hidden Oaks',
    'Sunset Park',
    'River Bend',
    'Cypress Run',
    'Lake Harbor',
    'South Grove',
  ],
  moving: [
    'Downtown',
    'North Loop',
    'Eastwood',
    'Crestview',
    'West End',
    'Barton Hills',
    'Oak Terrace',
    'South Lamar',
    'Riverside',
    'Mueller',
    'Highland',
    'Brentwood',
  ],
  'pressure-washing': [
    'Blue Ridge',
    'North Pines',
    'West Haven',
    'East Ridge',
    'Meadow Creek',
    'Lakewood',
    'Forest Glen',
    'Arlington Park',
    'Stonehaven',
    'Pleasant Hill',
    'Brookline',
    'Hollow Creek',
  ],
} as const;

const serviceIcons = {
  plumbing: ['Droplets', 'Wrench', 'Flame', 'Search', 'Bath', 'Workflow'],
  hvac: ['Snowflake', 'Flame', 'Fan', 'Workflow', 'Wind', 'TabletSmartphone'],
  roofing: ['Search', 'House', 'Hammer', 'CloudRainWind', 'ArrowUp', 'PanelsTopLeft'],
  landscaping: ['PencilRuler', 'Sprout', 'Flower2', 'Map', 'Droplets', 'Leaf'],
  cleaning: ['Sparkles', 'BrushCleaning', 'Truck', 'Hammer', 'ChefHat', 'ShowerHead'],
  electrician: ['PanelTop', 'BatteryCharging', 'Lightbulb', 'Plug', 'Shield', 'Cable'],
  handyman: ['PaintRoller', 'DoorOpen', 'Package2', 'SquareDashedBottom', 'Wrench', 'CalendarCog'],
  'pest-control': ['Search', 'Bug', 'Rat', 'Shield', 'Trees', 'ShieldCheck'],
  moving: ['Truck', 'Package', 'Sofa', 'Building2', 'Users', 'Warehouse'],
  'pressure-washing': ['SprayCan', 'Warehouse', 'TentTree', 'Fence', 'PanelsTopLeft', 'HousePlus'],
} as const;

const whyChooseUsIcons = ['Award', 'Clock3', 'ShieldCheck', 'BadgeDollarSign', 'Users', 'ThumbsUp'] as const;

function splitHeadline(headline: string) {
  const words = headline.split(' ');
  if (words.length <= 3) {
    return {
      headlineLine1: headline,
      headlineLine2Accent: '',
      headlineLine3: '',
    };
  }

  const firstBreak = Math.ceil(words.length / 3);
  const secondBreak = Math.ceil((words.length * 2) / 3);

  return {
    headlineLine1: words.slice(0, firstBreak).join(' '),
    headlineLine2Accent: words.slice(firstBreak, secondBreak).join(' '),
    headlineLine3: words.slice(secondBreak).join(' '),
  };
}

export function buildSiteContent(activeVariant: NicheSlug) {
  // EDIT NICHE CONTENT HERE
  const activeContent = CONTENT_REGISTRY[activeVariant];

  const business = {
    name: activeContent.business.name,
    tagline: activeContent.business.tagline,
    description: `${activeContent.business.tagline} ${activeContent.hero.subheadline}`,
    phone: activeContent.business.phone,
    email: activeContent.business.email,
    address: '123 Service Street',
    cityStateZip: 'Metro Area, USA',
    serviceAreaLabel: activeContent.serviceArea.description,
    social: defaultSocial,
    stats: defaultStats,
  } as const;

  const nav = {
    ctaLabel: activeContent.cta.buttonText,
    links: [
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
  } as const;

  const headlineParts = splitHeadline(activeContent.hero.headline);

  const hero = {
    badgeText: `Rated ${business.stats.rating}/5 by ${business.stats.reviewCount} Homeowners`,
    ...headlineParts,
    subtext: activeContent.hero.subheadline,
    ctaPrimaryLabel: activeContent.hero.primaryCta,
    ctaSecondaryLabel: activeContent.hero.secondaryCta,
    trustBadges: ['Licensed & Insured', 'Locally Trusted', 'Upfront Pricing'],
    stats: [
      { value: business.stats.yearsInBusiness, label: 'Years Experience', sub: 'Local service expertise', color: 'primary', stagger: true, showStar: false },
      { value: business.stats.happyCustomers, label: 'Homes Served', sub: 'Across the service area', color: 'accent', stagger: false, showStar: false },
      { value: business.stats.rating, label: 'Average Rating', sub: `${business.stats.reviewCount} reviews`, color: 'primary', stagger: false, showStar: true },
      { value: '24/7', label: 'Response Window', sub: 'Fast scheduling available', color: 'accent', stagger: true, showStar: false },
    ],
    imageUrl: activeContent.heroImage,
    imageAlt: `${business.name} ${activeVariant.replace('-', ' ')} service photo`,
  } as const;

  const services = {
    heading: activeContent.services.title,
    subheading: activeContent.about.description,
    items: activeContent.services.items.map((item, index) => ({
      icon: serviceIcons[activeVariant][index],
      title: item.title,
      description: item.description,
      features: [
        'Clear recommendations',
        'Professional workmanship',
        'Homeowner-focused service',
      ],
    })),
  } as const;

  const whyChooseUs = {
    heading: `Why Homeowners Choose ${business.name}`,
    subheading: 'Professional service, clear communication, and dependable follow-through on every visit.',
    items: [
      { icon: whyChooseUsIcons[0], title: 'Experienced Team', description: `Trusted local professionals for ${activeVariant.replace('-', ' ')} projects.` },
      { icon: whyChooseUsIcons[1], title: 'Responsive Scheduling', description: 'Fast booking and on-time arrival windows that respect your day.' },
      { icon: whyChooseUsIcons[2], title: 'Professional Standards', description: 'Careful workmanship with a clean, respectful jobsite approach.' },
      { icon: whyChooseUsIcons[3], title: 'Upfront Pricing', description: 'Clear scope and pricing before any major work begins.' },
      { icon: whyChooseUsIcons[4], title: 'Homeowner Focused', description: 'Every recommendation is built around residential needs and priorities.' },
      { icon: whyChooseUsIcons[5], title: 'Results That Last', description: 'Solutions designed to improve comfort, appearance, safety, or reliability.' },
    ],
  } as const;

  const about = {
    heading: activeContent.about.title,
    paragraphs: [
      activeContent.about.description,
      `${business.name} combines responsive scheduling, professional communication, and consistent execution so homeowners can move forward with confidence.`,
      'From first call to final walkthrough, our team keeps the process straightforward and focused on quality results.',
    ],
    availabilityBadge: {
      title: 'Local Service Available',
      subtitle: 'Fast response for homeowners across the area',
    },
    imageUrl: activeContent.heroImage,
    imageAlt: `${business.name} ${activeVariant.replace('-', ' ')} service photo`,
  } as const;

  const testimonials = {
    heading: 'What Local Homeowners Are Saying',
    subheading: 'Recent feedback from customers who chose this team for their home service needs.',
    items: activeContent.testimonials.map((item, index) => ({
      name: item.name,
      location: serviceAreaNames[activeVariant][index],
      rating: 5,
      text: item.quote,
      image: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=faces&fit=crop&w=96&h=96&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=faces&fit=crop&w=96&h=96&q=80',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=faces&fit=crop&w=96&h=96&q=80',
      ][index],
    })),
    overallRating: {
      score: business.stats.rating,
      reviewCount: business.stats.reviewCount,
    },
  } as const;

  const beforeAfter = {
    heading: 'Project Highlights',
    subheading: `See the kind of polished results ${business.name} delivers for homeowners.`,
    projects: [
      {
        title: `${activeContent.services.items[0].title} Upgrade`,
        before: activeContent.galleryImages[0],
        after: activeContent.galleryImages[1],
      },
      {
        title: `${activeContent.services.items[1].title} Project`,
        before: activeContent.galleryImages[1],
        after: activeContent.galleryImages[2],
      },
      {
        title: `${activeContent.services.items[2].title} Result`,
        before: activeContent.galleryImages[2],
        after: activeContent.galleryImages[3],
      },
      {
        title: `${activeContent.services.items[3].title} Transformation`,
        before: activeContent.galleryImages[3],
        after: activeContent.galleryImages[0],
      },
    ],
  } as const;

  const process = {
    heading: 'How It Works',
    subheading: 'A straightforward service process from first contact to completed work.',
    steps: [
      {
        icon: 'Phone',
        number: '01',
        title: 'Reach Out',
        description: 'Call or message us with your project details and preferred timeline.',
      },
      {
        icon: 'Calendar',
        number: '02',
        title: 'Schedule Service',
        description: 'Choose a convenient appointment window and review your options.',
      },
      {
        icon: 'CheckCircle2',
        number: '03',
        title: 'Get It Done',
        description: 'Our team completes the job professionally and keeps you informed throughout.',
      },
    ],
  } as const;

  const serviceArea = {
    heading: activeContent.serviceArea.title,
    subheading: activeContent.serviceArea.description,
    areas: serviceAreaNames[activeVariant],
    calloutText: "Don't see your neighborhood listed?",
    calloutStrong: 'Call our team for availability.',
    calloutSub: 'We may still be able to schedule your property. Reach us at',
  } as const;

  const faq = {
    heading: 'Frequently Asked Questions',
    subheading: 'Answers to common questions homeowners ask before booking service.',
    items: activeContent.faq.map((item) => ({
      question: item.question,
      answer: item.answer,
    })),
  } as const;

  const ctaBanner = {
    heading: activeContent.cta.headline,
    subheading: activeContent.cta.subheadline,
    ctaPrimaryLabel: activeContent.cta.buttonText,
    ctaSecondaryLabel: business.phone,
    footerBadges: 'Licensed Professionals • Clear Communication • Local Service',
  } as const;

  const contactForm = {
    heading: activeContent.cta.headline,
    subheading: activeContent.cta.subheadline,
    submitLabel: activeContent.cta.buttonText,
    successTitle: 'Request Received',
    successMessage: `Thanks for contacting ${business.name}. Our team will follow up shortly.`,
    privacyNote: 'Your information stays private and is only used to respond to your request.',
    serviceOptions: activeContent.services.items.map((item, index) => ({
      value: `${activeVariant}-${index + 1}`,
      label: item.title,
    })),
  } as const;

  const footer = {
    description: activeContent.about.description,
    quickLinks: [
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
    serviceLinks: activeContent.services.items.slice(0, 5).map((item) => ({
      label: item.title,
      href: '#services',
    })),
    legalLinks: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Sitemap', href: '#' },
    ],
  } as const;

  return {
    activeContent,
    business,
    nav,
    hero,
    services,
    whyChooseUs,
    about,
    testimonials,
    beforeAfter,
    process,
    serviceArea,
    faq,
    ctaBanner,
    contactForm,
    footer,
  };
}

export type SiteContentBundle = ReturnType<typeof buildSiteContent>;
