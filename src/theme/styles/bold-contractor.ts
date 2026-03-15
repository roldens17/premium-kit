import type { StyleVariant } from '../types';

// EDIT STYLE TOKENS HERE
export const boldContractorStyle: StyleVariant = {
  id: 'bold-contractor',
  label: 'Bold Contractor',
  typographyPreset: {
    label: 'Heavy Utility Sans',
    heroTitle: 'text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-[-0.05em] leading-[0.92]',
    sectionTitle: 'text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.04em]',
    body: 'text-base sm:text-lg leading-7',
    navLogo: 'text-xl font-black uppercase tracking-[-0.04em]',
  },
  spacingDensity: 'compact',
  hero: {
    shell: 'bg-black/10',
    badge: 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-sm font-bold uppercase tracking-[0.12em] shadow-lg',
    headline: 'max-w-3xl',
    subheadline: 'max-w-xl text-white/88',
    primaryButton: 'rounded-lg ring-2 ring-white/10 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)]',
    secondaryButton: 'rounded-lg border-white/35 bg-black/20',
    trustGrid: 'gap-3',
    trustBadge: 'rounded-lg border border-white/20 bg-black/20 px-4 py-3 shadow-lg',
    statCard: 'rounded-[1.1rem] border border-slate-900/10 bg-white p-6 shadow-[0_22px_48px_-24px_rgba(15,23,42,0.5)]',
    visualShell: 'rounded-[1.75rem] border border-white/15 bg-black/10 p-4 shadow-[0_24px_70px_-26px_rgba(0,0,0,0.45)]',
  },
  sectionHeading: {
    wrapper: 'text-center mb-14',
    title: 'mb-3',
    subheading: 'max-w-2xl mx-auto text-[var(--theme-muted)]',
  },
  buttons: {
    primary: 'inline-flex items-center justify-center gap-2 bg-[var(--theme-accent)] px-8 py-4 text-lg font-extrabold uppercase tracking-[0.05em] text-white transition-all hover:bg-[var(--theme-secondary)] hover:-translate-y-0.5',
    primarySmall: 'inline-flex items-center justify-center gap-2 bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-extrabold uppercase tracking-[0.05em] text-white transition-all hover:bg-[var(--theme-secondary)] hover:-translate-y-0.5',
    ghost: 'inline-flex items-center justify-center gap-2 border-2 px-8 py-4 text-lg font-bold uppercase tracking-[0.05em] text-white transition-all hover:bg-white/12',
  },
  cards: {
    service: 'rounded-[1rem] border-2 border-slate-900/6 bg-white p-8 shadow-[0_18px_36px_-20px_rgba(15,23,42,0.36)] transition-all hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--theme-primary)_22%,transparent)] hover:shadow-[0_25px_55px_-24px_rgba(15,23,42,0.45)]',
    muted: 'rounded-[1rem] border-2 border-slate-900/6 bg-[var(--theme-background)] p-8 shadow-[0_18px_36px_-24px_rgba(15,23,42,0.32)]',
    testimonial: 'rounded-[1rem] border-2 border-slate-900/6 bg-white p-8 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.36)]',
    beforeAfter: 'overflow-hidden rounded-[1rem] border-2 border-slate-900/6 bg-white shadow-[0_20px_44px_-24px_rgba(15,23,42,0.36)]',
    serviceArea: 'rounded-lg border-2 border-slate-900/6 bg-[var(--theme-background)] px-4 py-3',
    faq: 'rounded-[1rem] border-2 border-slate-900/6 bg-white shadow-sm',
  },
  iconWrappers: {
    sm: 'flex h-14 w-14 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--theme-primary)_12%,white)] ring-1 ring-[color-mix(in_srgb,var(--theme-primary)_18%,transparent)]',
    lg: 'mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--theme-primary)_12%,white)] ring-1 ring-[color-mix(in_srgb,var(--theme-primary)_18%,transparent)]',
    sectionBadge: 'inline-flex h-16 w-16 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--theme-primary)_12%,white)] ring-1 ring-[color-mix(in_srgb,var(--theme-primary)_18%,transparent)]',
  },
  testimonial: {
    ratingBadge: 'rounded-full border-2 border-[color-mix(in_srgb,var(--theme-accent)_22%,transparent)] bg-[color-mix(in_srgb,var(--theme-accent)_12%,white)] px-6 py-3',
  },
  nav: {
    header: 'border-b-2 border-slate-900/6 bg-white/96 shadow-[0_8px_20px_-16px_rgba(15,23,42,0.4)] backdrop-blur',
    mobilePanel: 'border-t-2 border-slate-900/6 bg-white shadow-xl',
    link: 'text-sm font-bold uppercase tracking-[0.06em]',
    phone: 'text-sm font-bold uppercase tracking-[0.04em]',
  },
  ctaBanner: {
    section: 'py-16 sm:py-20',
    panel: 'rounded-[1.5rem] border border-white/18 px-6 py-14 shadow-[0_28px_70px_-34px_rgba(0,0,0,0.58)]',
    heading: 'text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.04em] mb-4',
    subheading: 'text-xl sm:text-2xl text-white/86',
  },
  statsStrip: {
    section: 'relative -mt-8 pb-6 sm:-mt-12 sm:pb-10',
    panel: 'rounded-[1.4rem] border-2 border-slate-900/6 bg-white/97 p-5 shadow-[0_28px_65px_-40px_rgba(15,23,42,0.46)]',
    item: 'rounded-[1rem] border-2 border-slate-900/6 bg-white px-5 py-5 text-center shadow-[0_16px_34px_-28px_rgba(15,23,42,0.32)]',
    value: 'text-3xl sm:text-4xl font-black uppercase tracking-[-0.05em]',
    label: 'mt-2 text-sm font-bold uppercase tracking-[0.04em] text-[var(--theme-text)]',
    sub: 'mt-1 text-sm text-gray-600',
    overlayCard: 'rounded-xl border border-white/80 bg-white/94 px-5 py-4 shadow-[0_22px_50px_-36px_rgba(15,23,42,0.35)]',
  },
  contactForm: {
    shell: 'rounded-[1.25rem] border-2 border-slate-900/6 bg-[var(--theme-background)] p-8 shadow-[0_20px_50px_-32px_rgba(15,23,42,0.38)]',
    input: 'rounded-lg border-2 border-slate-300 bg-white px-4 py-3 transition-[border-color,box-shadow]',
    successShell: 'rounded-[1.25rem] border-2 p-12',
  },
  trust: {},
};
