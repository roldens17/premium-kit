import { cleaningTheme } from './themes/cleaning';
import { electricianTheme } from './themes/electrician';
import { handymanTheme } from './themes/handyman';
import { hvacTheme } from './themes/hvac';
import { landscapingTheme } from './themes/landscaping';
import { movingTheme } from './themes/moving';
import { pestControlTheme } from './themes/pest-control';
import { plumbingTheme } from './themes/plumbing';
import { pressureWashingTheme } from './themes/pressure-washing';
import { roofingTheme } from './themes/roofing';
import type { ThemePreset, ThemeSlug } from './types';

export const THEME_REGISTRY: Record<ThemeSlug, ThemePreset> = {
  plumbing: plumbingTheme,
  hvac: hvacTheme,
  roofing: roofingTheme,
  landscaping: landscapingTheme,
  cleaning: cleaningTheme,
  electrician: electricianTheme,
  handyman: handymanTheme,
  'pest-control': pestControlTheme,
  moving: movingTheme,
  'pressure-washing': pressureWashingTheme,
};

export const THEME_SLUGS = Object.keys(THEME_REGISTRY) as ThemeSlug[];

export type { ThemePreset, ThemeSlug } from './types';
