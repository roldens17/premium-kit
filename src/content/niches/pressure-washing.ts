import type { NicheContent } from '../types';
import { pressureWashingImages } from '../nicheImages';

export const pressureWashingContent = {
  business: {
    name: 'ClearStream Exterior Wash',
    tagline: 'Restore curb appeal without repainting.',
    phone: '(919) 555-0108',
    email: 'hello@clearstreamexterior.com',
  },
  hero: {
    headline: 'Professional Exterior Cleaning for a Brighter, Cleaner Home',
    subheadline:
      'Low-pressure soft washing and surface-safe pressure washing for siding, driveways, patios, and more.',
    primaryCta: 'Book Exterior Cleaning',
    secondaryCta: 'Get a Fast Quote',
  },
  services: {
    title: 'Exterior Pressure Washing Services',
    items: [
      {
        title: 'House Soft Washing',
        description: 'Remove algae, mildew, and grime from siding with gentle methods that protect finishes.',
      },
      {
        title: 'Driveway and Concrete Cleaning',
        description: 'Lift embedded dirt and stains from concrete surfaces for a cleaner first impression.',
      },
      {
        title: 'Deck and Patio Washing',
        description: 'Clean outdoor living areas carefully to improve appearance and reduce slippery buildup.',
      },
      {
        title: 'Fence Cleaning',
        description: 'Refresh wood and vinyl fencing to restore color and improve property presentation.',
      },
      {
        title: 'Gutter Brightening',
        description: 'Wash exterior gutter faces to remove striping and oxidation-related discoloration.',
      },
      {
        title: 'Pre-Sale Curb Appeal Cleaning',
        description: 'Prepare homes for listing photos and showings with comprehensive exterior surface cleaning.',
      },
    ],
  },
  about: {
    title: 'Surface-Safe Cleaning with Visible Results',
    description:
      'ClearStream Exterior Wash helps homeowners refresh property exteriors quickly and professionally. We match technique and pressure to each material, protect surrounding landscaping, and deliver consistent before-and-after quality.',
  },
  testimonials: [
    {
      name: 'Nathan O.',
      quote: 'Our siding looked years newer after soft washing, and there was no damage to paint or plants.',
    },
    {
      name: 'Brielle T.',
      quote: 'They cleaned our driveway and patio in one visit and the difference was immediate.',
    },
    {
      name: 'Samir Q.',
      quote: 'Excellent communication, fair pricing, and standout curb appeal results before we listed our house.',
    },
  ],
  faq: [
    {
      question: 'What is the difference between pressure washing and soft washing?',
      answer: 'Pressure washing uses higher force for durable surfaces, while soft washing uses lower pressure with cleaning solutions for delicate materials.',
    },
    {
      question: 'Is exterior washing safe for painted siding?',
      answer: 'Yes, we use surface-appropriate techniques designed to clean effectively without stripping sound paint.',
    },
    {
      question: 'How often should a home exterior be cleaned?',
      answer: 'Most homes benefit from annual cleaning, though shaded or humid areas may need more frequent service.',
    },
    {
      question: 'Do you remove oil stains from driveways?',
      answer: 'We treat and clean many common driveway stains, with results depending on stain age and surface condition.',
    },
    {
      question: 'Will you protect plants and outdoor fixtures?',
      answer: 'Yes, we pre-rinse and protect surrounding areas as part of our standard setup process.',
    },
  ],
  cta: {
    headline: 'Refresh Your Exterior in a Single Service Visit',
    subheadline: 'Schedule professional washing and bring back the clean look your home deserves.',
    buttonText: 'Restore My Curb Appeal',
  },
  serviceArea: {
    title: 'Neighborhood Exterior Cleaning Coverage',
    description: 'Providing residential exterior washing throughout local subdivisions, townhome communities, and nearby towns.',
  },
  ...pressureWashingImages,
} satisfies NicheContent;
