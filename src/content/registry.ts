import { cleaningContent } from './niches/cleaning';
import { electricianContent } from './niches/electrician';
import { handymanContent } from './niches/handyman';
import { hvacContent } from './niches/hvac';
import { landscapingContent } from './niches/landscaping';
import { movingContent } from './niches/moving';
import { pestControlContent } from './niches/pest-control';
import { plumbingContent } from './niches/plumbing';
import { pressureWashingContent } from './niches/pressure-washing';
import { roofingContent } from './niches/roofing';
import type { NicheContent, NicheSlug } from './types';

export const CONTENT_REGISTRY: Record<NicheSlug, NicheContent> = {
  plumbing: plumbingContent,
  hvac: hvacContent,
  roofing: roofingContent,
  landscaping: landscapingContent,
  cleaning: cleaningContent,
  electrician: electricianContent,
  handyman: handymanContent,
  'pest-control': pestControlContent,
  moving: movingContent,
  'pressure-washing': pressureWashingContent,
};

export const NICHE_SLUGS = Object.keys(CONTENT_REGISTRY) as NicheSlug[];

export type { NicheContent, NicheSlug } from './types';
