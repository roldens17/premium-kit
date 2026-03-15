import { ImageWithFallback } from './figma/ImageWithFallback';
import { useResolvedVariant } from '../variantContext';

export function About() {
  const { siteContent, ui } = useResolvedVariant();
  const { about, business } = siteContent;
  const { tw, preset } = ui;
  const { stats } = business;
  return (
    <section id="about" className={preset.sectionLight}>
      <div className={preset.container}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Copy */}
          <div>
            <h2 className={`text-3xl sm:text-4xl font-bold ${tw.textDark} mb-6`}>{about.heading}</h2>
            {about.paragraphs.map((p, i) => (
              <p key={i} className={`text-lg text-gray-700 ${i < about.paragraphs.length - 1 ? 'mb-4' : 'mb-6'}`}>{p}</p>
            ))}

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div>
                <div className={`text-3xl font-bold ${tw.textPrimary} mb-1`}>{stats.yearsInBusiness}</div>
                <div className="text-sm text-gray-600">Years in Business</div>
              </div>
              <div>
                <div className={`text-3xl font-bold ${tw.textPrimary} mb-1`}>{stats.happyCustomers}</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div>
                <div className={`text-3xl font-bold ${tw.textPrimary} mb-1`}>{stats.rating}★</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback src={about.imageUrl} alt={about.imageAlt} className="w-full h-full object-cover" />
            </div>
            <div className={`absolute -bottom-6 -left-6 ${tw.bgAccent} text-white p-6 rounded-xl shadow-xl max-w-xs`}>
              <p className="font-bold text-lg mb-1">{about.availabilityBadge.title}</p>
              <p className="text-sm text-green-50">{about.availabilityBadge.subtitle}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
