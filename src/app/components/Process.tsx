import type { ElementType } from 'react';
import { iconMap } from '../iconMap';
import { useResolvedVariant } from '../variantContext';

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] as ElementType | undefined;
  if (!Icon) return null;
  return <Icon className={className} />;
}

export function Process() {
  const { siteContent, ui } = useResolvedVariant();
  const { process: content } = siteContent;
  const { tw, preset } = ui;

  return (
    <section id="process" className={`py-16 sm:py-24 ${tw.bgPrimary} text-white`}>
      <div className={preset.container}>
        <div className={preset.sectionHeader}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{content.heading}</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">{content.subheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {content.steps.map((step, i) => (
            <div key={i} className="relative">
              {/* Connector line between steps (desktop) */}
              {i < content.steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-white/20" />
              )}
              <div className="relative text-center">
                <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6 relative border border-white/20">
                  <DynamicIcon name={step.icon} className="w-12 h-12 text-white relative z-10" />
                  <div className={`absolute -top-2 -right-2 w-12 h-12 ${tw.bgAccent} rounded-full flex items-center justify-center font-bold`}>
                    {step.number}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-white/80">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
