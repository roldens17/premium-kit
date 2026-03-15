import type { NicheContent } from '../types';
import { plumbingImages } from '../nicheImages';

export const plumbingContent = {
  business: {
    name: 'CopperLine Plumbing Co.',
    tagline: 'Fast fixes, clean work, dependable water flow.',
    phone: '(214) 555-0142',
    email: 'hello@copperlineplumbing.com',
  },
  hero: {
    headline: 'Plumbing Problems Solved Before They Disrupt Your Day',
    subheadline:
      'Licensed plumbers for leaks, clogs, water heaters, and urgent repairs with upfront pricing for homeowners.',
    primaryCta: 'Book Plumbing Service',
    secondaryCta: 'Get Same-Day Availability',
  },
  services: {
    title: 'Residential Plumbing Services',
    items: [
      {
        title: 'Emergency Leak Repair',
        description: 'We locate and stop active leaks quickly to protect floors, drywall, and cabinets.',
      },
      {
        title: 'Drain Cleaning',
        description: 'Professional clearing for kitchen, bath, and main line blockages without guesswork.',
      },
      {
        title: 'Water Heater Replacement',
        description: 'Install high-efficiency tank and tankless systems sized for your household demand.',
      },
      {
        title: 'Sewer Line Inspection',
        description: 'Camera diagnostics identify root intrusion, cracks, and line offsets before major backups.',
      },
      {
        title: 'Fixture Installation',
        description: 'Upgrade faucets, toilets, and showers with precise fittings and code-compliant connections.',
      },
      {
        title: 'Pipe Repiping',
        description: 'Replace aging galvanized or damaged lines to restore pressure and long-term reliability.',
      },
    ],
  },
  about: {
    title: 'Built for Homeowners Who Need Reliable Results',
    description:
      'CopperLine Plumbing Co. serves families who want clear communication, protected work areas, and repairs that last. Our team arrives prepared, explains options in plain language, and finishes with a full quality check before we leave.',
  },
  testimonials: [
    {
      name: 'Erin L.',
      quote: 'They fixed a slab leak in one visit and prevented serious water damage. The process felt organized from start to finish.',
    },
    {
      name: 'Marcus J.',
      quote: 'Best plumbing call I have made. The technician explained every option and the final bill matched the estimate exactly.',
    },
    {
      name: 'Dana P.',
      quote: 'Our new tankless water heater works perfectly, and the installation area was cleaner than before they arrived.',
    },
  ],
  faq: [
    {
      question: 'Do you provide emergency plumbing after business hours?',
      answer: 'Yes. We offer priority response for urgent leaks, burst pipes, and active drain backups.',
    },
    {
      question: 'How do you price plumbing jobs?',
      answer: 'We diagnose first, then provide upfront options so you approve scope and cost before work begins.',
    },
    {
      question: 'Can you replace old cast iron drain lines?',
      answer: 'Absolutely. We handle partial and full replacements based on inspection findings and code requirements.',
    },
    {
      question: 'Do you install homeowner-purchased fixtures?',
      answer: 'Yes, as long as parts are compatible and meet local plumbing standards.',
    },
    {
      question: 'Will you test everything before leaving?',
      answer: 'Every completed job includes pressure, drainage, and function testing to confirm proper operation.',
    },
  ],
  cta: {
    headline: 'Stop the Leak Before Costs Climb',
    subheadline: 'Schedule a licensed plumber now and get a clear repair plan today.',
    buttonText: 'Schedule My Plumbing Visit',
  },
  serviceArea: {
    title: 'Neighborhood Plumbing Coverage',
    description:
      'Serving homeowners across nearby suburbs, central neighborhoods, and surrounding residential communities within our local metro area.',
  },
  ...plumbingImages,
} satisfies NicheContent;
