import type { NicheSlug } from '../content/types';
import { NICHE_SLUGS } from '../content/registry';

export type SiteVariantKey = NicheSlug;

// SWITCH NICHE HERE
export const ACTIVE_NICHE: SiteVariantKey = 'plumbing';
const STORAGE_KEY = 'site-variant';

export function isSiteVariantKey(value: string | null): value is SiteVariantKey {
  return value !== null && NICHE_SLUGS.includes(value as SiteVariantKey);
}

export function getActiveNiche(): SiteVariantKey {
  if (typeof window === 'undefined') {
    return ACTIVE_NICHE;
  }

  const params = new URLSearchParams(window.location.search);
  const niche = params.get('niche') ?? params.get('variant');
  if (isSiteVariantKey(niche)) {
    window.localStorage.setItem(STORAGE_KEY, niche);
    return niche;
  }

  const storedNiche = window.localStorage.getItem(STORAGE_KEY);
  return isSiteVariantKey(storedNiche) ? storedNiche : ACTIVE_NICHE;
}

export function persistNiche(niche: SiteVariantKey) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, niche);
  }
}

// Backward-compatible aliases for older imports.
export const ACTIVE_VARIANT = ACTIVE_NICHE;
export const getActiveVariant = getActiveNiche;
export const persistVariant = persistNiche;
export const isNicheSlug = isSiteVariantKey;
