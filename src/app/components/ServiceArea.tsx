import { MapPin, Check } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function ServiceArea() {
  const { siteContent, ui, styleVariant } = useResolvedVariant();
  const { serviceArea: content, business } = siteContent;
  const { tw, preset } = ui;

  return (
    <section id="service-area" className={preset.sectionWhite}>
      <div className={preset.container}>
        <div className={preset.sectionHeader}>
          <div className={`${styleVariant.iconWrappers.sectionBadge} mb-4`}>
            <MapPin className={`w-8 h-8 ${tw.textPrimary}`} />
          </div>
          <h2 className={preset.heading}>{content.heading}</h2>
          <p className={preset.subheading}>{content.subheading}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {content.areas.map((area, i) => (
              <div key={i} className={`flex items-center gap-2 ${styleVariant.cards.serviceArea}`}>
                <Check className={`w-5 h-5 ${tw.textAccent} flex-shrink-0`} />
                <span className="text-gray-800">{area}</span>
              </div>
            ))}
          </div>

          <div className={`mt-12 text-center ${tw.bgPrimarySubtle} border-2 ${tw.borderPrimaryTint} rounded-xl p-8`}>
            <p className="text-lg text-gray-700 mb-4">
              {content.calloutText} <strong>{content.calloutStrong}</strong>
            </p>
            <p className="text-gray-600">
              {content.calloutSub}{' '}
              <a href={`tel:${business.phone}`} className={`${tw.textPrimary} font-semibold hover:opacity-80`}>
                {business.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
