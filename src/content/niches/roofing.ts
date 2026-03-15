import type { NicheContent } from '../types';
import { roofingImages } from '../nicheImages';

export const roofingContent = {
  business: {
    name: 'PeakGuard Roofing Group',
    tagline: 'Stronger roofs. Safer homes.',
    phone: '(303) 555-0191',
    email: 'info@peakguardroofing.com',
  },
  hero: {
    headline: 'Protect Your Home with Roofing Built for Real Weather',
    subheadline:
      'From storm damage response to full replacements, we deliver durable residential roofing with clear timelines.',
    primaryCta: 'Schedule Roof Inspection',
    secondaryCta: 'Request Storm Damage Assessment',
  },
  services: {
    title: 'Residential Roofing Services',
    items: [
      {
        title: 'Roof Inspections',
        description: 'Detailed evaluations identify wear, flashing issues, and hidden vulnerabilities before leaks spread.',
      },
      {
        title: 'Shingle Roof Replacement',
        description: 'Complete tear-off and installation using quality materials rated for your climate conditions.',
      },
      {
        title: 'Leak and Flashing Repair',
        description: 'Targeted repairs for penetrations, valleys, and vents to stop moisture intrusion quickly.',
      },
      {
        title: 'Storm Damage Restoration',
        description: 'Post-storm repairs for hail and wind damage with documentation to support insurance claims.',
      },
      {
        title: 'Roof Ventilation Upgrades',
        description: 'Improve attic airflow to reduce heat buildup, moisture risk, and premature shingle aging.',
      },
      {
        title: 'Gutter and Downspout Integration',
        description: 'Coordinate drainage components to move water away from roofing edges and foundations.',
      },
    ],
  },
  about: {
    title: 'Roofing Process Designed Around Accountability',
    description:
      'PeakGuard Roofing Group is built on strict installation standards, property protection, and honest communication. Homeowners choose us for precise inspections, documented scope, and crews that respect landscaping and cleanup expectations.',
  },
  testimonials: [
    {
      name: 'Shannon B.',
      quote: 'After a hailstorm, they provided photos, explained everything clearly, and completed our new roof ahead of schedule.',
    },
    {
      name: 'Tyler C.',
      quote: 'Their repair work fixed persistent leaks around our chimney that two other contractors missed.',
    },
    {
      name: 'Monica D.',
      quote: 'Professional crew, clean site, and excellent communication from estimate through final walkthrough.',
    },
  ],
  faq: [
    {
      question: 'How long does a roof replacement usually take?',
      answer: 'Most standard residential replacements are completed in one to three days depending on size and weather.',
    },
    {
      question: 'Can you inspect roof damage after severe storms?',
      answer: 'Yes, we provide prompt storm inspections with photo documentation and recommended next steps.',
    },
    {
      question: 'Do you handle permit requirements?',
      answer: 'We coordinate permit-related steps and ensure work meets local building code requirements.',
    },
    {
      question: 'What roofing materials do you install?',
      answer: 'We install architectural shingles and other residential systems selected for durability, curb appeal, and budget.',
    },
    {
      question: 'Will my yard be protected during the job?',
      answer: 'Yes, we use site protection measures and complete magnetic nail sweeps during cleanup.',
    },
  ],
  cta: {
    headline: 'Secure Your Roof Before the Next Storm Hits',
    subheadline: 'Book a professional roof evaluation and get a clear protection plan for your home.',
    buttonText: 'Get My Roof Checked',
  },
  serviceArea: {
    title: 'Residential Roofing Service Zone',
    description:
      'We work throughout local neighborhoods, suburban communities, and nearby towns within our regional coverage area.',
  },
  ...roofingImages,
} satisfies NicheContent;
