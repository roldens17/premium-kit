import type { NicheContent } from '../types';
import { cleaningImages } from '../nicheImages';

export const cleaningContent = {
  business: {
    name: 'BrightNest Home Cleaning',
    tagline: 'Detailed cleaning for healthier, easier living.',
    phone: '(404) 555-0163',
    email: 'book@brightnestcleaning.com',
  },
  hero: {
    headline: 'Reliable Home Cleaning That Frees Up Your Week',
    subheadline:
      'Recurring and one-time residential cleaning services delivered by vetted pros with consistent checklists.',
    primaryCta: 'Book House Cleaning',
    secondaryCta: 'View Recurring Plan Options',
  },
  services: {
    title: 'Residential Cleaning Services',
    items: [
      {
        title: 'Recurring Maintenance Cleaning',
        description: 'Weekly, biweekly, or monthly service to keep kitchens, bathrooms, and living areas consistently fresh.',
      },
      {
        title: 'Deep Cleaning Reset',
        description: 'Intensive top-to-bottom cleaning that tackles buildup in high-touch and hard-to-reach areas.',
      },
      {
        title: 'Move-In and Move-Out Cleaning',
        description: 'Detailed property cleaning to prepare homes for new occupants or final walkthroughs.',
      },
      {
        title: 'Post-Remodel Cleanup',
        description: 'Dust and debris removal after renovation projects so your home is ready to enjoy.',
      },
      {
        title: 'Kitchen Focus Service',
        description: 'Extra attention to appliance exteriors, cabinet fronts, counters, and sink sanitation.',
      },
      {
        title: 'Bathroom Sanitization Service',
        description: 'Thorough disinfection and polish for fixtures, tile, mirrors, and high-moisture surfaces.',
      },
    ],
  },
  about: {
    title: 'Consistent Quality, Not Just a Quick Tidy',
    description:
      'BrightNest Home Cleaning helps busy homeowners maintain a cleaner, more comfortable space without sacrificing weekends. Our teams follow proven checklists, use homeowner-safe products, and communicate clearly before and after each visit.',
  },
  testimonials: [
    {
      name: 'Rachel G.',
      quote: 'Their recurring service keeps our house guest-ready, and every cleaner has been professional and punctual.',
    },
    {
      name: 'Devon K.',
      quote: 'We booked a deep clean before hosting family and the results were honestly impressive.',
    },
    {
      name: 'Paige N.',
      quote: 'The move-out cleaning helped us pass final inspection without stress.',
    },
  ],
  faq: [
    {
      question: 'Do I need to be home during the cleaning?',
      answer: 'No, many clients provide entry instructions and return to a fully cleaned home.',
    },
    {
      question: 'Can I customize the cleaning checklist?',
      answer: 'Yes, we can prioritize rooms and tasks based on your schedule and preferences.',
    },
    {
      question: 'What products do you use?',
      answer: 'We use effective, home-safe products and can accommodate product requests when needed.',
    },
    {
      question: 'How long does a deep clean take?',
      answer: 'Duration varies by home size and condition; we provide a time estimate before appointment day.',
    },
    {
      question: 'Do you bring your own equipment?',
      answer: 'Yes, our team arrives with standard supplies and tools required for the scheduled service.',
    },
  ],
  cta: {
    headline: 'Get More Time Back in Your Week',
    subheadline: 'Set up dependable home cleaning and enjoy a consistently fresh space.',
    buttonText: 'Lock In My Cleaning Slot',
  },
  serviceArea: {
    title: 'Residential Cleaning Coverage',
    description:
      'Proudly serving homeowners in local neighborhoods, condo communities, and surrounding suburban areas.',
  },
  ...cleaningImages,
} satisfies NicheContent;
