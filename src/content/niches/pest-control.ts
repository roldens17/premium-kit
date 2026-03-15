import type { NicheContent } from '../types';
import { pestControlImages } from '../nicheImages';

export const pestControlContent = {
  business: {
    name: 'ShieldPoint Pest Control',
    tagline: 'Targeted treatments with long-term protection.',
    phone: '(813) 555-0137',
    email: 'office@shieldpointpest.com',
  },
  hero: {
    headline: 'Keep Pests Out with Safe, Strategic Home Treatments',
    subheadline:
      'Professional pest control for ants, roaches, rodents, spiders, and seasonal invaders with prevention-focused plans.',
    primaryCta: 'Schedule Pest Inspection',
    secondaryCta: 'Compare Protection Plans',
  },
  services: {
    title: 'Residential Pest Control Services',
    items: [
      {
        title: 'Comprehensive Pest Inspection',
        description: 'Identify activity, entry points, and risk zones to build a precise treatment plan.',
      },
      {
        title: 'Ant and Roach Control',
        description: 'Apply targeted products and barrier methods to remove active colonies and reduce return visits.',
      },
      {
        title: 'Rodent Exclusion and Control',
        description: 'Address mice and rat issues with trapping, sanitation guidance, and structural sealing recommendations.',
      },
      {
        title: 'Spider and Crawling Insect Treatment',
        description: 'Treat perimeter and interior areas where spiders and common invaders typically harbor.',
      },
      {
        title: 'Mosquito Reduction Service',
        description: 'Lower mosquito activity around yards and patios with seasonal treatment cycles.',
      },
      {
        title: 'Ongoing Home Protection Plans',
        description: 'Routine service programs designed to prevent infestations before they spread indoors.',
      },
    ],
  },
  about: {
    title: 'Modern Pest Management for Family Homes',
    description:
      'ShieldPoint Pest Control uses an inspection-first approach to solve pest issues efficiently and responsibly. Homeowners rely on us for clear service reports, practical prevention tips, and consistent follow-up support.',
  },
  testimonials: [
    {
      name: 'Megan Y.',
      quote: 'The technician found entry points we missed and our ant problem has stayed under control since.',
    },
    {
      name: 'Andre L.',
      quote: 'Professional, informative, and respectful of our pets and schedule during treatment.',
    },
    {
      name: 'Kelly R.',
      quote: 'Rodent activity stopped after their exclusion work and follow-up visit. Very satisfied.',
    },
  ],
  faq: [
    {
      question: 'Are your treatments safe for kids and pets?',
      answer: 'We apply products according to label standards and provide clear guidance for safe re-entry timing.',
    },
    {
      question: 'How soon will I see results after treatment?',
      answer: 'Many issues improve quickly, while full control timelines vary by pest type and infestation severity.',
    },
    {
      question: 'Do you offer one-time and recurring service?',
      answer: 'Yes, we provide both single-issue treatments and ongoing preventative protection plans.',
    },
    {
      question: 'Can you help prevent pests from returning?',
      answer: 'Prevention is central to our approach, including entry-point recommendations and maintenance guidance.',
    },
    {
      question: 'What pests do you treat most often in residential areas?',
      answer: 'Common calls include ants, roaches, spiders, rodents, mosquitoes, and other seasonal intruders.',
    },
  ],
  cta: {
    headline: 'Take Back Your Home from Unwanted Pests',
    subheadline: 'Book an expert inspection and receive a treatment plan tailored to your property.',
    buttonText: 'Protect My Home Now',
  },
  serviceArea: {
    title: 'Local Pest Control Service Region',
    description: 'Serving homeowners across surrounding neighborhoods with responsive scheduling and recurring protection options.',
  },
  ...pestControlImages,
} satisfies NicheContent;
