import { LAYOUT_VARIANT_KEYS, type LayoutVariantKey } from '../layout/layoutRegistry';

// SWITCH LAYOUT HERE
export const ACTIVE_LAYOUT: LayoutVariantKey = 'split-hero';

const STORAGE_KEY = 'layout-variant';

export function isLayoutVariantKey(value: string | null): value is LayoutVariantKey {
  return value !== null && LAYOUT_VARIANT_KEYS.includes(value as LayoutVariantKey);
}

export function getActiveLayout(): LayoutVariantKey {
  if (typeof window === 'undefined') {
    return ACTIVE_LAYOUT;
  }

  const layout = new URLSearchParams(window.location.search).get('layout');
  if (isLayoutVariantKey(layout)) {
    window.localStorage.setItem(STORAGE_KEY, layout);
    return layout;
  }

  const storedLayout = window.localStorage.getItem(STORAGE_KEY);
  return isLayoutVariantKey(storedLayout) ? storedLayout : ACTIVE_LAYOUT;
}

export function persistLayout(layout: LayoutVariantKey) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, layout);
  }
}
