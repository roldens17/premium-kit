import { lazy, Suspense, type CSSProperties } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsStrip } from './components/StatsStrip';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { VariantSwitcher } from './components/VariantSwitcher';
import { ResolvedVariantProvider, useResolvedVariant } from './variantContext';

const About = lazy(() => import('./components/About').then((module) => ({ default: module.About })));
const Testimonials = lazy(() =>
  import('./components/Testimonials').then((module) => ({ default: module.Testimonials })),
);
const BeforeAfter = lazy(() =>
  import('./components/BeforeAfter').then((module) => ({ default: module.BeforeAfter })),
);
const Process = lazy(() => import('./components/Process').then((module) => ({ default: module.Process })));
const ServiceArea = lazy(() =>
  import('./components/ServiceArea').then((module) => ({ default: module.ServiceArea })),
);
const FAQ = lazy(() => import('./components/FAQ').then((module) => ({ default: module.FAQ })));
const CTABanner = lazy(() =>
  import('./components/CTABanner').then((module) => ({ default: module.CTABanner })),
);
const ContactForm = lazy(() =>
  import('./components/ContactForm').then((module) => ({ default: module.ContactForm })),
);
const Footer = lazy(() => import('./components/Footer').then((module) => ({ default: module.Footer })));

function SectionFallback() {
  return <div className="h-24 bg-white" aria-hidden="true" />;
}

function AppSections() {
  const { nicheTheme, layoutVariant } = useResolvedVariant();
  const orderedSections = layoutVariant.sectionOrder ?? ([
    'services',
    'whyChooseUs',
    'about',
    'testimonials',
    'beforeAfter',
    'process',
    'serviceArea',
    'faq',
    'ctaBanner',
    'contactForm',
    'footer',
  ] as const);

  const sections = {
    services: <Services />,
    whyChooseUs: <WhyChooseUs />,
    about: <About />,
    testimonials: <Testimonials />,
    beforeAfter: <BeforeAfter />,
    process: <Process />,
    serviceArea: <ServiceArea />,
    faq: <FAQ />,
    ctaBanner: <CTABanner />,
    contactForm: <ContactForm />,
    footer: <Footer />,
  } as const;

  return (
    <div
      className="min-h-screen bg-white text-[var(--theme-text)]"
      style={
        {
          '--theme-primary': nicheTheme.primary,
          '--theme-secondary': nicheTheme.secondary,
          '--theme-accent': nicheTheme.accent,
          '--theme-background': nicheTheme.background,
          '--theme-surface': nicheTheme.surface,
          '--theme-text': nicheTheme.text,
          '--theme-muted': nicheTheme.muted,
        } as CSSProperties
      }
    >
      <TopBar />
      <Navbar />
      <Hero />
      <StatsStrip />
      <Suspense fallback={<SectionFallback />}>
        {orderedSections.map((sectionKey) => (
          <div key={sectionKey}>{sections[sectionKey]}</div>
        ))}
      </Suspense>
      <VariantSwitcher />
    </div>
  );
}

export default function App() {
  return (
    <ResolvedVariantProvider>
      <AppSections />
    </ResolvedVariantProvider>
  );
}
