import { Star } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function StatsStrip() {
  const { siteContent, ui, styleVariant, nicheTheme } = useResolvedVariant();
  const { hero } = siteContent;
  const { tw, preset } = ui;

  return (
    <section className={styleVariant.statsStrip.section} aria-label="Company stats">
      <div className={preset.container}>
        <div className={styleVariant.statsStrip.panel}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {hero.stats.map((stat) => (
              <div key={stat.label} className={styleVariant.statsStrip.item}>
                <div className={`flex items-center justify-center gap-2 ${styleVariant.statsStrip.value} ${stat.color === 'accent' ? tw.textAccent : tw.textPrimary}`}>
                  <span>{stat.value}</span>
                  {stat.showStar ? <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" /> : null}
                </div>
                <div className={styleVariant.statsStrip.label}>{stat.label}</div>
                <div className={styleVariant.statsStrip.sub}>{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
