import { ArrowRight, Phone } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function CTABanner() {
  const { siteContent, ui, styleVariant, nicheTheme } = useResolvedVariant();
  const { ctaBanner: content, business } = siteContent;
  const { preset } = ui;

  return (
    <section
      className={styleVariant.ctaBanner.section}
      style={{ backgroundImage: `linear-gradient(120deg, ${nicheTheme.primary}, ${nicheTheme.secondary})` }}
    >
      <div className={preset.container}>
        <div className={`${styleVariant.ctaBanner.panel} text-center text-white`}>
          <h2 className={styleVariant.ctaBanner.heading}>{content.heading}</h2>
          <p className={`${styleVariant.ctaBanner.subheading} mb-8`}>{content.subheading}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#contact" className={preset.btnPrimary}>
              {content.ctaPrimaryLabel}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={`tel:${business.phone}`} className={preset.btnGhost}>
              <Phone className="w-5 h-5" />
              {content.ctaSecondaryLabel}
            </a>
          </div>

          <p className="mt-6 text-sm text-white/80">
            {content.footerBadges}
          </p>
        </div>
      </div>
    </section>
  );
}
