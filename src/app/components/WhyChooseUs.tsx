import type { ElementType } from 'react';
import { iconMap } from '../iconMap';
import { useResolvedVariant } from '../variantContext';

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] as ElementType | undefined;
  if (!Icon) return null;
  return <Icon className={className} />;
}

export function WhyChooseUs() {
  const { siteContent, ui } = useResolvedVariant();
  const { whyChooseUs: content } = siteContent;
  const { tw, preset } = ui;

  return (
    <section className={preset.sectionWhite}>
      <div className={preset.container}>
        <div className={preset.sectionHeader}>
          <h2 className={preset.heading}>{content.heading}</h2>
          <p className={preset.subheading}>{content.subheading}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items.map((item, i) => (
            <div key={i} className={`${preset.cardLight} text-center`}>
              <div className={preset.iconBoxLg}>
                <DynamicIcon name={item.icon} className={preset.iconLg} />
              </div>
              <h3 className={`text-xl font-bold ${tw.textDark} mb-2`}>{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
