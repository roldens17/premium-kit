import type { ElementType } from 'react';
import { iconMap } from '../iconMap';
import { useResolvedVariant } from '../variantContext';

// Resolves an icon name string (e.g. 'Wrench') to the Lucide React component
function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] as ElementType | undefined;
  if (!Icon) return null;
  return <Icon className={className} />;
}

export function Services() {
  const { siteContent, ui } = useResolvedVariant();
  const { services: content } = siteContent;
  const { tw, preset } = ui;

  return (
    <section id="services" className={preset.sectionLight}>
      <div className={preset.container}>
        <div className={preset.sectionHeader}>
          <h2 className={preset.heading}>{content.heading}</h2>
          <p className={preset.subheading}>{content.subheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items.map((service, i) => (
            <div key={i} className={preset.card}>
              <div className={preset.iconBox}>
                <DynamicIcon name={service.icon} className={preset.icon} />
              </div>
              <h3 className={`text-xl font-bold ${tw.textDark} mb-3`}>{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className={`${tw.textAccent} mt-0.5`}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
