import type { StyleVariant } from '../types';

// EDIT STYLE TOKENS HERE
export const friendlyLocalStyle: StyleVariant = {
  id: 'friendly-local',
  label: 'Friendly Local',
  typographyPreset: {
    label: 'Soft Rounded Sans',
    heroTitle: 'text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.98]',
    sectionTitle: 'text-3xl sm:text-4xl font-bold tracking-[-0.03em]',
    body: 'text-base sm:text-lg leading-8',
    navLogo: 'text-xl font-bold tracking-[-0.03em]',
  },
  spacingDensity: 'relaxed',
  hero: {
    shell: 'bg-white/8 backdrop-blur-[1px]',
    badge: 'inline-flex items-center gap-2 rounded-full border border-white/24 bg-white/14 px-4 py-2 text-sm font-semibold shadow-sm',
    headline: 'max-w-3xl',
    subheadline: 'max-w-2xl text-white/88',
    primaryButton: 'rounded-full shadow-lg shadow-black/10',
    secondaryButton: 'rounded-full border-white/34 bg-white/10',
    trustGrid: 'gap-4',
    trustBadge: 'rounded-2xl border border-white/18 bg-white/12 px-4 py-3 shadow-md',
    statCard: 'rounded-[1.75rem] border border-white/60 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.25)]',
    visualShell: 'rounded-[2.25rem] border border-white/18 bg-white/10 p-5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.28)] backdrop-blur-sm',
  },
  sectionHeading: {
    wrapper: 'text-center mb-18',
    title: 'mb-4',
    subheading: 'max-w-2xl mx-auto text-[var(--theme-muted)]',
  },
  buttons: {
    primary: 'inline-flex items-center justify-center gap-2 bg-[var(--theme-accent)] px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-[var(--theme-secondary)] hover:-translate-y-0.5',
    primarySmall: 'inline-flex items-center justify-center gap-2 bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--theme-secondary)] hover:-translate-y-0.5',
    ghost: 'inline-flex items-center justify-center gap-2 border-2 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/12',
  },
  cards: {
    service: 'rounded-[1.75rem] border border-white/70 bg-white p-8 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.28)] transition-all hover:-translate-y-1 hover:shadow-[0_24px_55px_-30px_rgba(15,23,42,0.3)]',
    muted: 'rounded-[1.75rem] border border-white/70 bg-[color-mix(in_srgb,var(--theme-background)_86%,white)] p-8 shadow-[0_16px_36px_-28px_rgba(15,23,42,0.24)]',
    testimonial: 'rounded-[1.75rem] border border-white/70 bg-white p-8 shadow-[0_18px_42px_-30px_rgba(15,23,42,0.24)]',
    beforeAfter: 'overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-[0_18px_42px_-30px_rgba(15,23,42,0.22)]',
    serviceArea: 'rounded-2xl border border-white/70 bg-[color-mix(in_srgb,var(--theme-background)_88%,white)] px-4 py-3',
    faq: 'rounded-[1.5rem] border border-white/70 bg-white shadow-sm',
  },
  iconWrappers: {
    sm: 'flex h-14 w-14 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--theme-primary)_10%,white)]',
    lg: 'mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-[color-mix(in_srgb,var(--theme-primary)_10%,white)]',
    sectionBadge: 'inline-flex h-16 w-16 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--theme-primary)_10%,white)]',
  },
  testimonial: {
    ratingBadge: 'rounded-full border border-[color-mix(in_srgb,var(--theme-accent)_18%,transparent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,white)] px-6 py-3',
  },
  nav: {
    header: 'border-b border-slate-200/70 bg-white/92 shadow-[0_10px_28px_-24px_rgba(15,23,42,0.28)] backdrop-blur',
    mobilePanel: 'border-t border-slate-200/70 bg-white/96 shadow-lg',
    link: 'text-sm font-semibold',
    phone: 'text-sm font-semibold',
  },
  ctaBanner: {
    section: 'py-16 sm:py-20',
    panel: 'rounded-[2.25rem] border border-white/20 px-6 py-14 shadow-[0_26px_70px_-40px_rgba(15,23,42,0.36)] backdrop-blur-sm',
    heading: 'text-3xl sm:text-4xl font-bold tracking-[-0.03em] mb-4',
    subheading: 'text-xl sm:text-2xl text-white/88',
  },
  statsStrip: {
    section: 'relative -mt-8 pb-6 sm:-mt-12 sm:pb-10',
    panel: 'rounded-[2rem] border border-white/75 bg-white/96 p-5 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.3)] backdrop-blur',
    item: 'rounded-[1.5rem] border border-white/80 bg-white px-5 py-5 text-center shadow-[0_14px_34px_-28px_rgba(15,23,42,0.22)]',
    value: 'text-3xl sm:text-4xl font-bold tracking-[-0.04em]',
    label: 'mt-2 text-sm font-semibold text-[var(--theme-text)]',
    sub: 'mt-1 text-sm text-gray-600',
    overlayCard: 'rounded-[1.35rem] border border-white/80 bg-white/94 px-5 py-4 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.24)] backdrop-blur',
  },
  contactForm: {
    shell: 'rounded-[2rem] border border-white/75 bg-[color-mix(in_srgb,var(--theme-background)_84%,white)] p-8 shadow-[0_22px_55px_-36px_rgba(15,23,42,0.3)]',
    input: 'rounded-2xl border border-slate-300 bg-white px-4 py-3 shadow-sm transition-[border-color,box-shadow]',
    successShell: 'rounded-[2rem] border-2 p-12',
  },
  trust: {
    badge: 'rounded-full',
  },
};
