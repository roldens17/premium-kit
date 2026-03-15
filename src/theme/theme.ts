import type { LayoutVariant } from '../layout/types';
import type { StyleVariant, ThemeClassSet } from './types';

export function createThemeClassSet(styleVariant: StyleVariant, layoutVariant: LayoutVariant): ThemeClassSet {
  const sectionAlignment = layoutVariant.flags?.centerSectionHeadings ? 'text-center' : 'text-center';
  const sectionSpacing =
    styleVariant.spacingDensity === 'compact'
      ? 'py-14 sm:py-20'
      : styleVariant.spacingDensity === 'relaxed'
        ? 'py-20 sm:py-28'
        : 'py-16 sm:py-24';

  return {
    tw: {
      bgPrimary: 'bg-[var(--theme-primary)]',
      bgPrimaryTint: 'bg-[color-mix(in_srgb,var(--theme-primary)_10%,transparent)]',
      bgPrimarySubtle: 'bg-[color-mix(in_srgb,var(--theme-primary)_5%,transparent)]',
      bgDark: 'bg-[var(--theme-text)]',
      bgLight: 'bg-[var(--theme-background)]',
      bgAccent: 'bg-[var(--theme-accent)]',
      bgAccentTint: 'bg-[color-mix(in_srgb,var(--theme-accent)_10%,transparent)]',
      bgAccentDark: 'bg-[var(--theme-secondary)]',
      textPrimary: 'text-[var(--theme-primary)]',
      textDark: 'text-[var(--theme-text)]',
      textAccent: 'text-[var(--theme-accent)]',
      borderPrimaryTint: 'border-[color-mix(in_srgb,var(--theme-primary)_20%,transparent)]',
      borderAccentTint: 'border-[color-mix(in_srgb,var(--theme-accent)_20%,transparent)]',
      hoverBgPrimary: 'hover:bg-[var(--theme-primary)]',
      hoverBgAccentDark: 'hover:bg-[var(--theme-secondary)]',
      hoverTextPrimary: 'hover:text-[var(--theme-primary)]',
      hoverTextAccent: 'hover:text-[var(--theme-accent)]',
      focusRingPrimary: 'focus:ring-[var(--theme-primary)]',
    },
    preset: {
      container: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8',
      sectionHeader: `${sectionAlignment} ${styleVariant.sectionHeading.wrapper}`,
      heading: `${styleVariant.typographyPreset.sectionTitle} text-[var(--theme-text)] ${styleVariant.sectionHeading.title}`,
      subheading: `${styleVariant.typographyPreset.body} ${styleVariant.sectionHeading.subheading}`,
      sectionLight: `${sectionSpacing} bg-[var(--theme-background)]`,
      sectionWhite: `${sectionSpacing} bg-white`,
      btnPrimary: `${styleVariant.buttons.primary} ${styleVariant.hero.primaryButton}`,
      btnPrimarySmall: `${styleVariant.buttons.primarySmall}`,
      btnGhost: `${styleVariant.buttons.ghost} ${styleVariant.hero.secondaryButton}`,
      card: styleVariant.cards.service,
      cardLight: styleVariant.cards.muted,
      iconBox: styleVariant.iconWrappers.sm,
      iconBoxLg: styleVariant.iconWrappers.lg,
      icon: 'h-7 w-7 text-[var(--theme-primary)]',
      iconLg: 'h-8 w-8 text-[var(--theme-primary)]',
    },
  };
}
