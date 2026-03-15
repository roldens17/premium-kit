import { ImageWithFallback } from './figma/ImageWithFallback';
import { useResolvedVariant } from '../variantContext';

export function BeforeAfter() {
  const { siteContent, ui, styleVariant } = useResolvedVariant();
  const { beforeAfter: content } = siteContent;
  const { tw, preset } = ui;

  return (
    <section className={preset.sectionLight}>
      <div className={preset.container}>
        <div className={preset.sectionHeader}>
          <h2 className={preset.heading}>{content.heading}</h2>
          <p className={preset.subheading}>{content.subheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.projects.map((project, i) => (
            <div key={i} className={styleVariant.cards.beforeAfter}>
              <div className="grid grid-cols-2">
                <div className="relative">
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">Before</div>
                  <div className="aspect-square">
                    <ImageWithFallback src={project.before} alt={`${project.title} before`} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="relative">
                  <div className={`absolute top-4 left-4 ${tw.bgAccent} text-white px-3 py-1 rounded-full text-sm font-semibold z-10`}>After</div>
                  <div className="aspect-square">
                    <ImageWithFallback src={project.after} alt={`${project.title} after`} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
              <div className="p-4 text-center">
                <h3 className={`font-bold ${tw.textDark}`}>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
