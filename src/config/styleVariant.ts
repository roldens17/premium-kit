import { STYLE_VARIANT_KEYS, type StyleVariantKey } from '../theme/styleRegistry';

// SWITCH STYLE HERE
export const ACTIVE_STYLE: StyleVariantKey = 'modern-corporate';

const STORAGE_KEY = 'style-variant';

export function isStyleVariantKey(value: string | null): value is StyleVariantKey {
  return value !== null && STYLE_VARIANT_KEYS.includes(value as StyleVariantKey);
}

export function getActiveStyle(): StyleVariantKey {
  if (typeof window === 'undefined') {
    return ACTIVE_STYLE;
  }

  const style = new URLSearchParams(window.location.search).get('style');
  if (isStyleVariantKey(style)) {
    window.localStorage.setItem(STORAGE_KEY, style);
    return style;
  }

  const storedStyle = window.localStorage.getItem(STORAGE_KEY);
  return isStyleVariantKey(storedStyle) ? storedStyle : ACTIVE_STYLE;
}

export function persistStyle(style: StyleVariantKey) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, style);
  }
}
