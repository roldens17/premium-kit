import type { NicheSlug } from '../content/types';

export type ThemeSlug = NicheSlug;

export interface ThemePreset {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
}

export type StyleVariantKey =
  | 'modern-corporate'
  | 'bold-contractor'
  | 'friendly-local';

export interface TypographyPreset {
  label: string;
  heroTitle: string;
  sectionTitle: string;
  body: string;
  navLogo: string;
}

export interface StyleVariant {
  id: StyleVariantKey;
  label: string;
  typographyPreset: TypographyPreset;
  spacingDensity: 'compact' | 'balanced' | 'relaxed';
  hero: {
    shell: string;
    badge: string;
    headline: string;
    subheadline: string;
    primaryButton: string;
    secondaryButton: string;
    trustGrid: string;
    trustBadge: string;
    statCard: string;
    visualShell: string;
  };
  sectionHeading: {
    wrapper: string;
    title: string;
    subheading: string;
  };
  buttons: {
    primary: string;
    primarySmall: string;
    ghost: string;
  };
  cards: {
    service: string;
    muted: string;
    testimonial: string;
    beforeAfter: string;
    serviceArea: string;
    faq: string;
  };
  iconWrappers: {
    sm: string;
    lg: string;
    sectionBadge: string;
  };
  testimonial: {
    ratingBadge: string;
  };
  nav: {
    header: string;
    mobilePanel: string;
    link: string;
    phone: string;
  };
  ctaBanner: {
    section: string;
    panel: string;
    heading: string;
    subheading: string;
  };
  statsStrip: {
    section: string;
    panel: string;
    item: string;
    value: string;
    label: string;
    sub: string;
    overlayCard: string;
  };
  contactForm: {
    shell: string;
    input: string;
    successShell: string;
  };
  trust: {
    badge?: string;
  };
}

export interface ThemeClassSet {
  tw: {
    bgPrimary: string;
    bgPrimaryTint: string;
    bgPrimarySubtle: string;
    bgDark: string;
    bgLight: string;
    bgAccent: string;
    bgAccentTint: string;
    bgAccentDark: string;
    textPrimary: string;
    textDark: string;
    textAccent: string;
    borderPrimaryTint: string;
    borderAccentTint: string;
    hoverBgPrimary: string;
    hoverBgAccentDark: string;
    hoverTextPrimary: string;
    hoverTextAccent: string;
    focusRingPrimary: string;
  };
  preset: {
    container: string;
    sectionHeader: string;
    heading: string;
    subheading: string;
    sectionLight: string;
    sectionWhite: string;
    btnPrimary: string;
    btnPrimarySmall: string;
    btnGhost: string;
    card: string;
    cardLight: string;
    iconBox: string;
    iconBoxLg: string;
    icon: string;
    iconLg: string;
  };
}
