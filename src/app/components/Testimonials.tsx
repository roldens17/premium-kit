import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useResolvedVariant } from '../variantContext';

export function Testimonials() {
  const { siteContent, ui, styleVariant, nicheTheme } = useResolvedVariant();
  const { testimonials: content } = siteContent;
  const { tw, preset } = ui;

  return (
    <section id="testimonials" className={preset.sectionWhite}>
      <div className={preset.container}>
        <div className={preset.sectionHeader}>
          <h2 className={preset.heading}>{content.heading}</h2>
          <p className={preset.subheading}>{content.subheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items.map((t, i) => (
            <div key={i} className={`${styleVariant.cards.testimonial} relative`}>
              <Quote className="w-10 h-10 mb-4" style={{ color: `${nicheTheme.primary}33` }} />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                  <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className={`font-bold ${tw.textDark}`}>{t.name}</div>
                  <div className="text-sm text-gray-600">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating pill */}
        <div className="text-center mt-12">
          <div className={`inline-flex items-center gap-2 ${styleVariant.testimonial.ratingBadge} ${tw.textAccent}`}>
            <Star className={`w-5 h-5 ${tw.textAccent}`} style={{ fill: nicheTheme.accent }} />
            <span className={`font-semibold ${tw.textDark}`}>{content.overallRating.score} out of 5 stars</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-700">Based on {content.overallRating.reviewCount} reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
