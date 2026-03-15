import type { NicheContent } from '../types';
import { electricianImages } from '../nicheImages';

export const electricianContent = {
  business: {
    name: 'CurrentCraft Electric',
    tagline: 'Safe power upgrades for modern homes.',
    phone: '(480) 555-0114',
    email: 'support@currentcraftelectric.com',
  },
  hero: {
    headline: 'Licensed Electrical Work Done Safely and Correctly',
    subheadline:
      'From panel upgrades to lighting installs, we deliver code-compliant residential electrical solutions with clear pricing.',
    primaryCta: 'Schedule Electrical Service',
    secondaryCta: 'Request a Safety Inspection',
  },
  services: {
    title: 'Home Electrical Services',
    items: [
      {
        title: 'Electrical Panel Upgrades',
        description: 'Replace outdated panels to support modern appliance loads and improve overall safety.',
      },
      {
        title: 'EV Charger Installation',
        description: 'Install dedicated circuits and Level 2 charging equipment for convenient at-home charging.',
      },
      {
        title: 'Lighting Design and Install',
        description: 'Upgrade interior and exterior lighting for better visibility, efficiency, and curb appeal.',
      },
      {
        title: 'Outlet and Switch Replacement',
        description: 'Repair or replace worn devices, add GFCI protection, and improve daily functionality.',
      },
      {
        title: 'Whole-Home Surge Protection',
        description: 'Guard sensitive electronics and appliances from damaging voltage spikes.',
      },
      {
        title: 'Electrical Troubleshooting',
        description: 'Diagnose flickering lights, tripping breakers, and intermittent power issues quickly.',
      },
    ],
  },
  about: {
    title: 'Precision Electrical Service for Everyday Home Safety',
    description:
      'CurrentCraft Electric serves homeowners who want dependable workmanship and strong communication. We evaluate existing systems carefully, explain upgrade options in plain terms, and complete each job to current electrical code standards.',
  },
  testimonials: [
    {
      name: 'Liam E.',
      quote: 'They upgraded our panel and mapped every circuit clearly. The work quality was excellent.',
    },
    {
      name: 'Tina F.',
      quote: 'Our EV charger installation was clean, fast, and fully explained from permit to final test.',
    },
    {
      name: 'Harold V.',
      quote: 'No more random breaker trips since their troubleshooting visit. Very thorough electrician.',
    },
  ],
  faq: [
    {
      question: 'Is an electrical panel upgrade worth it for older homes?',
      answer: 'If your panel is undersized or outdated, upgrading improves capacity, reliability, and safety.',
    },
    {
      question: 'Do you install dedicated circuits for new appliances?',
      answer: 'Yes, we install correctly rated circuits for ovens, HVAC units, dryers, and other heavy loads.',
    },
    {
      question: 'Can you add recessed lighting in finished rooms?',
      answer: 'Yes, we plan fixture placement carefully to minimize disruption and maximize lighting quality.',
    },
    {
      question: 'Do you perform home electrical inspections?',
      answer: 'We provide comprehensive inspections and prioritized recommendations for repairs or upgrades.',
    },
    {
      question: 'How quickly can you respond to urgent electrical issues?',
      answer: 'We offer priority scheduling for power loss, burning smells, and safety-related electrical concerns.',
    },
  ],
  cta: {
    headline: "Upgrade Your Home's Electrical System with Confidence",
    subheadline: 'Book licensed electrical service and protect your home with code-compliant work.',
    buttonText: 'Book My Electrician',
  },
  serviceArea: {
    title: 'Neighborhood Electrical Service Area',
    description: 'Serving residential properties across the metro core and nearby suburbs with prompt scheduling.',
  },
  ...electricianImages,
} satisfies NicheContent;
