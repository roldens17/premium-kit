import type { LayoutVariant, LayoutVariantKey } from './types';

export const LAYOUT_REGISTRY: Record<LayoutVariantKey, LayoutVariant> = {
  'split-hero': {
    id: 'split-hero',
    label: 'Split Hero',
    heroLayout: 'split',
    flags: {
      emphasizeHeroStats: true,
      centerSectionHeadings: false,
      stackHeroVisualOnMobile: true,
    },
  },
  'centered-hero': {
    id: 'centered-hero',
    label: 'Centered Hero',
    heroLayout: 'centered',
    flags: {
      emphasizeHeroStats: false,
      centerSectionHeadings: true,
      stackHeroVisualOnMobile: true,
    },
  },
};

export const LAYOUT_VARIANT_KEYS = Object.keys(LAYOUT_REGISTRY) as LayoutVariantKey[];

export type { LayoutVariant, LayoutVariantKey, HomeSectionKey } from './types';
