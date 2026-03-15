import type { StyleVariant } from '../types';

// EDIT STYLE TOKENS HERE
export const modernCorporateStyle: StyleVariant = {
  id: 'modern-corporate',
  label: 'Modern Corporate',
  typographyPreset: {
    label: 'Refined Sans',
    heroTitle: 'text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-[-0.04em] leading-[0.95]',
    sectionTitle: 'text-3xl sm:text-4xl font-semibold tracking-[-0.03em]',
    body: 'text-base sm:text-lg leading-8',
    navLogo: 'text-xl font-semibold tracking-[-0.04em]',
  },
  spacingDensity: 'balanced',
  hero: {
    shell: 'bg-white/10 backdrop-blur-[2px]',
    badge: 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold shadow-sm',
    headline: 'max-w-3xl',
    subheadline: 'max-w-2xl text-white/82',
    primaryButton: 'rounded-xl shadow-xl shadow-black/15',
    secondaryButton: 'rounded-xl border-white/30 bg-white/8',
    trustGrid: 'gap-4',
    trustBadge: 'rounded-xl border border-white/18 bg-white/10 px-4 py-3 shadow-lg shadow-black/10',
    statCard: 'rounded-[1.5rem] border border-white/60 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.45)]',
    visualShell: 'rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/20 backdrop-blur-sm',
  },
  sectionHeading: {
    wrapper: 'text-center mb-16',
    title: 'mb-4',
    subheading: 'max-w-2xl mx-auto text-[var(--theme-muted)]',
  },
  buttons: {
    primary: 'inline-flex items-center justify-center gap-2 bg-[var(--theme-accent)] px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-[var(--theme-secondary)] hover:-translate-y-0.5',
    primarySmall: 'inline-flex items-center justify-center gap-2 bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--theme-secondary)] hover:-translate-y-0.5',
    ghost: 'inline-flex items-center justify-center gap-2 border-2 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/12',
  },
  cards: {
    service: 'rounded-[1.35rem] border border-slate-200/80 bg-white p-8 shadow-[0_18px_45px_-28px_rgba(15,23,42,0.38)] transition-all hover:-translate-y-1 hover:shadow-[0_24px_55px_-24px_rgba(15,23,42,0.35)]',
    muted: 'rounded-[1.35rem] border border-slate-200/75 bg-[var(--theme-background)] p-8 shadow-[0_15px_40px_-30px_rgba(15,23,42,0.3)] transition-all hover:shadow-[0_20px_50px_-28px_rgba(15,23,42,0.32)]',
    testimonial: 'rounded-[1.35rem] border border-slate-200/75 bg-white p-8 shadow-[0_18px_45px_-30px_rgba(15,23,42,0.28)]',
    beforeAfter: 'overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-white shadow-[0_18px_45px_-30px_rgba(15,23,42,0.3)]',
    serviceArea: 'rounded-xl border border-slate-200/75 bg-[var(--theme-background)] px-4 py-3',
    faq: 'rounded-[1.2rem] border border-slate-200/75 bg-white shadow-sm',
  },
  iconWrappers: {
    sm: 'flex h-14 w-14 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--theme-primary)_10%,white)]',
    lg: 'mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--theme-primary)_10%,white)]',
    sectionBadge: 'inline-flex h-16 w-16 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--theme-primary)_10%,white)]',
  },
  testimonial: {
    ratingBadge: 'rounded-full border border-[color-mix(in_srgb,var(--theme-accent)_18%,transparent)] bg-[color-mix(in_srgb,var(--theme-accent)_10%,white)] px-6 py-3',
  },
  nav: {
    header: 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur',
    mobilePanel: 'border-t border-slate-200/80 bg-white/98 shadow-lg',
    link: 'text-sm font-medium',
    phone: 'text-sm font-semibold',
  },
  ctaBanner: {
    section: 'py-16 sm:py-20',
    panel: 'rounded-[2rem] border border-white/20 px-6 py-14 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.6)] backdrop-blur-sm',
    heading: 'text-3xl sm:text-4xl font-semibold tracking-[-0.03em] mb-4',
    subheading: 'text-xl sm:text-2xl text-white/84',
  },
  statsStrip: {
    section: 'relative -mt-10 pb-6 sm:-mt-14 sm:pb-10',
    panel: 'rounded-[1.75rem] border border-slate-200/80 bg-white/96 p-5 shadow-[0_28px_70px_-46px_rgba(15,23,42,0.4)] backdrop-blur',
    item: 'rounded-[1.2rem] border border-slate-200/80 bg-white px-5 py-5 text-center shadow-[0_16px_40px_-34px_rgba(15,23,42,0.28)]',
    value: 'text-3xl sm:text-4xl font-semibold tracking-[-0.04em]',
    label: 'mt-2 text-sm font-semibold text-[var(--theme-text)]',
    sub: 'mt-1 text-sm text-gray-600',
    overlayCard: 'rounded-2xl border border-white/75 bg-white/92 px-5 py-4 shadow-[0_20px_50px_-34px_rgba(15,23,42,0.32)] backdrop-blur',
  },
  contactForm: {
    shell: 'rounded-[1.5rem] border border-slate-200/80 bg-[var(--theme-background)] p-8 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.35)]',
    input: 'rounded-xl border border-slate-300 bg-white px-4 py-3 shadow-sm transition-[border-color,box-shadow]',
    successShell: 'rounded-[1.5rem] border-2 p-12',
  },
  trust: {},
};
