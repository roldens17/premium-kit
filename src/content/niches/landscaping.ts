import type { NicheContent } from '../types';
import { landscapingImages } from '../nicheImages';

export const landscapingContent = {
  business: {
    name: 'Everline Outdoor Design',
    tagline: 'Yards that look better every season.',
    phone: '(615) 555-0126',
    email: 'team@everlineoutdoor.com',
  },
  hero: {
    headline: 'Landscape Upgrades That Elevate Curb Appeal and Usability',
    subheadline:
      'Custom lawn, planting, and hardscape solutions for homeowners who want a polished outdoor space without the hassle.',
    primaryCta: 'Start My Landscape Project',
    secondaryCta: 'Book an On-Site Consultation',
  },
  services: {
    title: 'Home Landscaping Services',
    items: [
      {
        title: 'Landscape Design Planning',
        description: 'Create a tailored outdoor plan that balances aesthetics, drainage, and long-term maintenance needs.',
      },
      {
        title: 'Sod and Lawn Installation',
        description: 'Install fresh turf with proper grading and soil prep for a healthy, even lawn.',
      },
      {
        title: 'Planting and Garden Beds',
        description: 'Design and install low-maintenance plant palettes that fit local climate and sun exposure.',
      },
      {
        title: 'Patio and Walkway Hardscapes',
        description: 'Build functional paver spaces that improve outdoor living and traffic flow.',
      },
      {
        title: 'Irrigation System Service',
        description: 'Install and tune irrigation for efficient watering and reduced seasonal waste.',
      },
      {
        title: 'Seasonal Yard Refresh',
        description: 'Pruning, mulching, and cleanup services keep your property looking neat year-round.',
      },
    ],
  },
  about: {
    title: 'Design-Forward Landscaping with Practical Execution',
    description:
      'Everline Outdoor Design combines creative planning with dependable installation standards. We help homeowners transform underused yards into attractive, functional spaces that are easier to maintain and enjoy.',
  },
  testimonials: [
    {
      name: 'Kelsey H.',
      quote: 'They turned our patchy backyard into a clean, usable space we actually spend time in now.',
    },
    {
      name: 'Brian W.',
      quote: 'From design sketch to final planting, everything felt organized and professionally managed.',
    },
    {
      name: 'Jasmine S.',
      quote: 'Our front yard now has standout curb appeal, and the irrigation setup is saving water.',
    },
  ],
  faq: [
    {
      question: 'Do you offer both design and installation?',
      answer: 'Yes, we handle planning, material selection, and installation for a cohesive result.',
    },
    {
      question: 'Can you build low-maintenance landscapes?',
      answer: 'Absolutely. We prioritize hardy plant choices and efficient layouts that reduce upkeep.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Timing depends on project scope, but we provide a detailed schedule before work starts.',
    },
    {
      question: 'Do you install drainage improvements?',
      answer: 'Yes, we include grading and drainage solutions where water pooling is an issue.',
    },
    {
      question: 'Can existing features be incorporated into a redesign?',
      answer: 'We regularly integrate existing trees, patios, and structures into updated layouts.',
    },
  ],
  cta: {
    headline: 'Transform Your Yard Into a Space You Use Daily',
    subheadline: 'Schedule a consultation and receive a clear plan for your outdoor upgrade.',
    buttonText: 'Plan My Landscape Upgrade',
  },
  serviceArea: {
    title: 'Local Outdoor Project Coverage',
    description:
      'Serving homeowners across nearby neighborhoods with on-site consultations and full-service landscape execution.',
  },
  ...landscapingImages,
} satisfies NicheContent;
