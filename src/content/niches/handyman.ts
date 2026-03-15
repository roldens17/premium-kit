import type { NicheContent } from '../types';
import { handymanImages } from '../nicheImages';

export const handymanContent = {
  business: {
    name: 'HomeFix Pro Handyman',
    tagline: 'Small repairs handled the right way.',
    phone: '(704) 555-0189',
    email: 'care@homefixprohandyman.com',
  },
  hero: {
    headline: 'One Trusted Handyman Team for Your Home To-Do List',
    subheadline:
      'Professional help for repairs, installations, and maintenance tasks that keep your home running smoothly.',
    primaryCta: 'Book a Handyman Visit',
    secondaryCta: 'Get a Multi-Task Estimate',
  },
  services: {
    title: 'General Home Handyman Services',
    items: [
      {
        title: 'Drywall Patch and Repair',
        description: 'Fix holes, cracks, and dents with smooth finishing ready for paint.',
      },
      {
        title: 'Door and Hardware Adjustments',
        description: 'Correct sticking doors, misaligned latches, and worn hardware for better function.',
      },
      {
        title: 'Furniture and Fixture Assembly',
        description: 'Assemble shelves, cabinets, and wall-mounted items securely and level.',
      },
      {
        title: 'Trim and Caulking Refresh',
        description: 'Restore clean edges around baseboards, windows, and baths for a finished look.',
      },
      {
        title: 'Minor Plumbing and Electrical Tasks',
        description: 'Handle approved light-duty replacements like faucets, fixtures, and switches.',
      },
      {
        title: 'Seasonal Home Maintenance',
        description: 'Complete preventive tasks that reduce wear and keep systems in better condition.',
      },
    ],
  },
  about: {
    title: 'Dependable Craftsmanship for Everyday Home Needs',
    description:
      'HomeFix Pro Handyman helps homeowners clear repair backlogs with organized service and quality workmanship. We show up prepared, handle multiple tasks efficiently, and leave your space clean and functional.',
  },
  testimonials: [
    {
      name: 'Olivia C.',
      quote: 'They knocked out six different repairs in one morning and everything was done neatly.',
    },
    {
      name: 'Peter A.',
      quote: 'Great communication, fair pricing, and the finished work looks professional throughout the house.',
    },
    {
      name: 'Sierra D.',
      quote: 'Finally found a handyman service that arrives on time and follows through on every detail.',
    },
  ],
  faq: [
    {
      question: 'Can I combine multiple small jobs in one appointment?',
      answer: 'Yes, we can bundle tasks to save time and provide better overall value.',
    },
    {
      question: 'Do you provide materials for repairs?',
      answer: 'We can supply common materials or work with items you already purchased.',
    },
    {
      question: 'What jobs are outside handyman scope?',
      answer: 'Large structural work and specialized trade projects may require licensed specialty contractors.',
    },
    {
      question: 'How are handyman services priced?',
      answer: 'Pricing depends on task complexity and duration, with clear estimates before work starts.',
    },
    {
      question: 'Do you offer recurring maintenance visits?',
      answer: 'Yes, we offer seasonal and quarterly maintenance scheduling for ongoing home upkeep.',
    },
  ],
  cta: {
    headline: 'Cross Off Repairs Without Losing Your Weekend',
    subheadline: 'Schedule a skilled handyman and get multiple home tasks completed in one visit.',
    buttonText: 'Start My To-Do List Service',
  },
  serviceArea: {
    title: 'Local Handyman Coverage',
    description: 'We serve homeowners across nearby residential communities with flexible appointment windows.',
  },
  ...handymanImages,
} satisfies NicheContent;
