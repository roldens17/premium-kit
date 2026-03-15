import type { NicheContent } from '../types';
import { movingImages } from '../nicheImages';

export const movingContent = {
  business: {
    name: 'AnchorPoint Moving Co.',
    tagline: 'Local moves handled with care and speed.',
    phone: '(512) 555-0150',
    email: 'moves@anchorpointmoving.com',
  },
  hero: {
    headline: 'Stress-Less Moving for Your Next Home Transition',
    subheadline:
      'Professional residential movers for packing, loading, transport, and setup with transparent rates and careful handling.',
    primaryCta: 'Get a Moving Quote',
    secondaryCta: 'Check Available Move Dates',
  },
  services: {
    title: 'Residential Moving Services',
    items: [
      {
        title: 'Local Home Moves',
        description: 'Efficient neighborhood and cross-town moves with organized loading and route planning.',
      },
      {
        title: 'Packing and Unpacking',
        description: 'Optional full or partial packing services to protect valuables and simplify move day.',
      },
      {
        title: 'Furniture Disassembly and Reassembly',
        description: 'Break down and rebuild large items safely for cleaner transport and easier setup.',
      },
      {
        title: 'Apartment and Condo Moves',
        description: 'Navigate stairs, elevators, and building requirements with experienced urban moving crews.',
      },
      {
        title: 'Senior Relocation Support',
        description: 'Patient, structured assistance for downsizing and transitions to new living arrangements.',
      },
      {
        title: 'Secure Storage Coordination',
        description: 'Short-term storage solutions when move-in timing and move-out timing do not align.',
      },
    ],
  },
  about: {
    title: 'Moving Built Around Planning and Protection',
    description:
      'AnchorPoint Moving Co. helps homeowners move with less disruption and fewer surprises. We focus on punctual crews, careful item protection, and clear communication from quote through final placement.',
  },
  testimonials: [
    {
      name: 'Courtney I.',
      quote: 'They arrived on time, wrapped everything properly, and finished our move faster than expected.',
    },
    {
      name: 'Evan S.',
      quote: 'Best moving experience we have had. Nothing was damaged and the team stayed professional all day.',
    },
    {
      name: 'Priya B.',
      quote: 'Great coordination from booking to completion, especially with our apartment building restrictions.',
    },
  ],
  faq: [
    {
      question: 'How far in advance should I schedule a local move?',
      answer: 'Two to four weeks is ideal, though we can often accommodate shorter notice when availability allows.',
    },
    {
      question: 'Do you provide packing materials?',
      answer: 'Yes, we offer boxes, wrapping supplies, and packing services based on your selected package.',
    },
    {
      question: 'Can you move specialty items like pianos or safes?',
      answer: 'We assess specialty items in advance to plan equipment, crew size, and safe handling procedures.',
    },
    {
      question: 'Are your moving rates hourly or flat-rate?',
      answer: 'We provide clear pricing options based on home size, distance, and service level.',
    },
    {
      question: 'Do you place furniture in rooms at the new home?',
      answer: 'Yes, our crew places major items where you want them during unload.',
    },
  ],
  cta: {
    headline: 'Make Your Next Move Easier from Day One',
    subheadline: 'Request your personalized quote and secure a dependable moving crew.',
    buttonText: 'Plan My Move Today',
  },
  serviceArea: {
    title: 'Local Residential Moving Area',
    description: 'We help homeowners relocate throughout the metro area, including nearby suburbs and adjacent communities.',
  },
  ...movingImages,
} satisfies NicheContent;
