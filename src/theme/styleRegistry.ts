import { boldContractorStyle } from './styles/bold-contractor';
import { friendlyLocalStyle } from './styles/friendly-local';
import { modernCorporateStyle } from './styles/modern-corporate';
import type { StyleVariant, StyleVariantKey } from './types';

export const STYLE_REGISTRY: Record<StyleVariantKey, StyleVariant> = {
  'modern-corporate': modernCorporateStyle,
  'bold-contractor': boldContractorStyle,
  'friendly-local': friendlyLocalStyle,
};

export const STYLE_VARIANT_KEYS = Object.keys(STYLE_REGISTRY) as StyleVariantKey[];

export type { StyleVariant, StyleVariantKey } from './types';
