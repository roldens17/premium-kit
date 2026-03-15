export type LayoutVariantKey = 'split-hero' | 'centered-hero';

export type HomeSectionKey =
  | 'services'
  | 'whyChooseUs'
  | 'about'
  | 'testimonials'
  | 'beforeAfter'
  | 'process'
  | 'serviceArea'
  | 'faq'
  | 'ctaBanner'
  | 'contactForm'
  | 'footer';

export interface LayoutVariant {
  id: LayoutVariantKey;
  label: string;
  heroLayout: 'split' | 'centered';
  sectionOrder?: HomeSectionKey[];
  flags?: {
    emphasizeHeroStats?: boolean;
    centerSectionHeadings?: boolean;
    stackHeroVisualOnMobile?: boolean;
  };
}
