import { createContext, useContext, type ReactNode } from 'react';
import { getActiveLayout } from '../config/layoutVariant';
import { getActiveNiche, type SiteVariantKey } from '../config/siteVariant';
import { getActiveStyle } from '../config/styleVariant';
import { buildSiteContent, type SiteContentBundle } from '../content/siteContent';
import { LAYOUT_REGISTRY } from '../layout/layoutRegistry';
import type { LayoutVariantKey } from '../layout/types';
import { THEME_REGISTRY } from '../theme/registry';
import { STYLE_REGISTRY } from '../theme/styleRegistry';
import { createThemeClassSet } from '../theme/theme';
import type { StyleVariantKey, ThemeClassSet, ThemePreset } from '../theme/types';

export interface ResolvedVariantContextValue {
  activeNiche: SiteVariantKey;
  activeStyle: StyleVariantKey;
  activeLayout: LayoutVariantKey;
  nicheTheme: ThemePreset;
  styleVariant: (typeof STYLE_REGISTRY)[StyleVariantKey];
  layoutVariant: (typeof LAYOUT_REGISTRY)[LayoutVariantKey];
  siteContent: SiteContentBundle;
  ui: ThemeClassSet;
}

function buildResolvedVariantContext(): ResolvedVariantContextValue {
  const activeNiche = getActiveNiche();
  const activeStyle = getActiveStyle();
  const activeLayout = getActiveLayout();
  const nicheTheme = THEME_REGISTRY[activeNiche];
  const styleVariant = STYLE_REGISTRY[activeStyle];
  const layoutVariant = LAYOUT_REGISTRY[activeLayout];
  const siteContent = buildSiteContent(activeNiche);
  const ui = createThemeClassSet(styleVariant, layoutVariant);

  return {
    activeNiche,
    activeStyle,
    activeLayout,
    nicheTheme,
    styleVariant,
    layoutVariant,
    siteContent,
    ui,
  };
}

const VariantContext = createContext<ResolvedVariantContextValue | null>(null);

export function ResolvedVariantProvider({ children }: { children: ReactNode }) {
  const value = buildResolvedVariantContext();
  return <VariantContext.Provider value={value}>{children}</VariantContext.Provider>;
}

export function useResolvedVariant() {
  const value = useContext(VariantContext);
  if (!value) {
    throw new Error('useResolvedVariant must be used inside ResolvedVariantProvider.');
  }

  return value;
}
