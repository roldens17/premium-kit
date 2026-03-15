import type { NicheContent } from '../types';
import { hvacImages } from '../nicheImages';

export const hvacContent = {
  business: {
    name: 'SummitAir Home Comfort',
    tagline: 'Steady temperatures in every season.',
    phone: '(602) 555-0178',
    email: 'service@summitaircomfort.com',
  },
  hero: {
    headline: 'Heating and Cooling That Keeps Your Home Comfortable Year-Round',
    subheadline:
      'Certified HVAC technicians for repairs, replacements, tune-ups, and indoor air upgrades designed for American homes.',
    primaryCta: 'Request HVAC Service',
    secondaryCta: 'Ask About New System Options',
  },
  services: {
    title: 'Complete Home HVAC Solutions',
    items: [
      {
        title: 'AC Repair',
        description: 'Rapid diagnostics and reliable part replacement to restore cooling without unnecessary upsells.',
      },
      {
        title: 'Furnace Service',
        description: 'Seasonal maintenance and repairs that improve safety, airflow, and winter heating performance.',
      },
      {
        title: 'System Installation',
        description: 'Properly sized air conditioners and heat pumps installed for efficiency and balanced comfort.',
      },
      {
        title: 'Ductwork Optimization',
        description: 'Seal and adjust duct systems to reduce hot spots, noise, and wasted energy.',
      },
      {
        title: 'Indoor Air Quality',
        description: 'Install filtration, purification, and humidity control solutions for cleaner indoor breathing.',
      },
      {
        title: 'Smart Thermostat Setup',
        description: 'Program connected thermostats for simpler scheduling, remote control, and utility savings.',
      },
    ],
  },
  about: {
    title: 'Comfort Engineering with Practical Advice',
    description:
      'SummitAir Home Comfort helps homeowners make smart HVAC decisions without pressure. We focus on accurate load calculations, transparent recommendations, and clean installations that deliver dependable comfort and lower operating costs.',
  },
  testimonials: [
    {
      name: 'Noah R.',
      quote: 'Our upstairs finally cools evenly after they corrected airflow and sealed the ducts. Huge improvement.',
    },
    {
      name: 'Alyssa M.',
      quote: 'The technician diagnosed a capacitor issue in minutes and had our AC running the same afternoon.',
    },
    {
      name: 'Greg T.',
      quote: 'They replaced our furnace and thermostat with a clear plan and zero surprises on installation day.',
    },
  ],
  faq: [
    {
      question: 'How often should HVAC maintenance be scheduled?',
      answer: 'Most homeowners benefit from two tune-ups per year, one for cooling season and one for heating season.',
    },
    {
      question: 'Do you work on heat pumps and gas furnaces?',
      answer: 'Yes, our team services both systems and can explain which setup fits your home best.',
    },
    {
      question: 'Can a new thermostat reduce utility bills?',
      answer: 'A properly configured smart thermostat can reduce waste by improving runtime scheduling and temperature control.',
    },
    {
      question: 'When should an HVAC unit be replaced instead of repaired?',
      answer: 'If repairs are frequent, efficiency is poor, or the system is near end-of-life, replacement is often more cost-effective.',
    },
    {
      question: 'Do you provide written estimates?',
      answer: 'Yes, we provide detailed written options before any installation or major repair work begins.',
    },
  ],
  cta: {
    headline: 'Upgrade Comfort Before the Next Weather Swing',
    subheadline: 'Book service today for efficient performance and consistent indoor temperatures.',
    buttonText: 'Reserve My HVAC Appointment',
  },
  serviceArea: {
    title: 'Local Heating and Cooling Coverage',
    description:
      'We serve homeowners across our city and nearby suburbs with fast scheduling and dependable on-time arrival windows.',
  },
  ...hvacImages,
} satisfies NicheContent;
