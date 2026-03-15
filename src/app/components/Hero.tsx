import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useResolvedVariant } from '../variantContext';

export function Hero() {
  const { siteContent, ui, layoutVariant, styleVariant, nicheTheme } = useResolvedVariant();
  const { hero, business } = siteContent;
  const { tw, preset } = ui;
  const isCenteredHero = layoutVariant.heroLayout === 'centered';
  const overlayStat = hero.stats[2];
  const centeredHeadline = (
    <span className="mx-auto block max-w-[12ch]">
      <span className="block">{hero.headlineLine1}</span>
      <span className="mx-auto block max-w-[10ch] text-white [text-shadow:0_10px_28px_rgba(15,23,42,0.22)]">
        <span className={`${tw.textAccent}`}>{hero.headlineLine2Accent}</span>
      </span>
      <span className="mx-auto block max-w-[9ch]">{hero.headlineLine3}</span>
    </span>
  );

  const heroText = (
    <div className={`text-white ${isCenteredHero ? 'mx-auto max-w-4xl text-center' : ''}`}>
      <div className={`${styleVariant.hero.badge} ${styleVariant.trust.badge ?? ''} ${isCenteredHero ? 'mb-5 px-4 py-1.5 text-xs shadow-sm shadow-black/10' : 'mb-6'}`}>
        <Star className={`w-4 h-4 ${tw.textAccent}`} style={{ fill: nicheTheme.accent }} />
        <span>{hero.badgeText}</span>
      </div>

      <h1 className={`${styleVariant.typographyPreset.heroTitle} ${styleVariant.hero.headline} ${isCenteredHero ? 'mx-auto mb-5 leading-[0.9]' : 'mb-6'}`}>
        {isCenteredHero ? (
          centeredHeadline
        ) : (
          <>
            {hero.headlineLine1}
            <span className="block text-white [text-shadow:0_10px_28px_rgba(15,23,42,0.22)]">
              <span className={`${tw.textAccent}`}>{hero.headlineLine2Accent}</span>
            </span>
            {hero.headlineLine3}
          </>
        )}
      </h1>

      <p className={`${styleVariant.typographyPreset.body} ${styleVariant.hero.subheadline} ${isCenteredHero ? 'mx-auto mb-6 max-w-[34rem] text-white/78' : 'mb-8'}`}>
        {hero.subtext}
      </p>

      <div className={`flex flex-col gap-4 sm:flex-row ${isCenteredHero ? 'mx-auto mb-6 max-w-[33rem] justify-center sm:gap-3' : 'mb-10'}`}>
        <a href="#contact" className={`${preset.btnPrimary} ${isCenteredHero ? 'sm:flex-1' : ''}`}>
          {hero.ctaPrimaryLabel}
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </a>
        <a href={`tel:${business.phone}`} className={`${preset.btnGhost} ${isCenteredHero ? 'sm:flex-1' : ''}`}>
          <span aria-hidden="true">📞</span>
          {hero.ctaSecondaryLabel}
        </a>
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-3 ${isCenteredHero ? 'mx-auto max-w-[48rem] gap-2.5 sm:gap-3' : styleVariant.hero.trustGrid}`}>
        {hero.trustBadges.map((badge) => (
          <div
            key={badge}
            className={`flex items-center gap-3 ${styleVariant.hero.trustBadge} ${isCenteredHero ? 'justify-center rounded-full border border-white/10 bg-white/6 px-3.5 py-1.5 text-sm text-white/88 shadow-none backdrop-blur-0' : ''}`}
          >
            <CheckCircle2 className={`${isCenteredHero ? 'h-3.5 w-3.5' : 'w-5 h-5'} ${tw.textAccent} flex-shrink-0`} />
            <span className={`${isCenteredHero ? 'text-xs sm:text-sm' : 'text-sm'} font-medium`}>{badge}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const heroVisual = (
    <div className={`relative ${styleVariant.hero.visualShell} ${isCenteredHero ? 'rounded-[1.5rem] border-white/8 bg-white/5 p-2.5 shadow-[0_22px_55px_-38px_rgba(15,23,42,0.24)]' : ''}`}>
      <div className={`overflow-hidden border bg-white/8 ${isCenteredHero ? 'rounded-[1.2rem] border-white/8' : 'rounded-[1.4rem] border-white/15'}`}>
        <div className={`${isCenteredHero ? 'aspect-[16/9]' : 'aspect-[16/10] sm:aspect-[5/4] lg:aspect-[16/11]'}`}>
          <ImageWithFallback src={hero.imageUrl} alt={hero.imageAlt} className="h-full w-full object-cover" />
        </div>
      </div>
      <div className={`absolute bottom-5 left-5 hidden max-w-[220px] lg:block ${styleVariant.statsStrip.overlayCard} ${isCenteredHero ? 'hidden' : ''}`}>
        <div className={`flex items-center gap-2 text-2xl font-semibold ${overlayStat.color === 'accent' ? tw.textAccent : tw.textPrimary}`}>
          <span>{overlayStat.value}</span>
          {overlayStat.showStar ? <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" /> : null}
        </div>
        <div className="mt-1 text-sm font-semibold text-[var(--theme-text)]">{overlayStat.label}</div>
        <div className="mt-1 text-sm text-gray-600">{overlayStat.sub}</div>
      </div>
    </div>
  );

  return (
    <div className={`relative ${tw.bgPrimary} overflow-hidden`}>
      {/* Geometric background blobs */}
      <div className={`absolute inset-0 ${isCenteredHero ? 'opacity-[0.08]' : 'opacity-10'}`}>
        <div className={`absolute top-0 left-0 bg-white rounded-full blur-3xl ${isCenteredHero ? 'h-[26rem] w-[26rem]' : 'h-96 w-96'}`} />
        <div className={`absolute bottom-0 right-0 bg-white rounded-full blur-3xl ${isCenteredHero ? 'h-[24rem] w-[24rem]' : 'h-96 w-96'}`} />
      </div>
      {isCenteredHero ? (
        <div
          className="absolute left-1/2 top-24 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-white/10 blur-[120px]"
          aria-hidden="true"
        />
      ) : null}
      {isCenteredHero ? (
        <div
          className="absolute left-1/2 top-28 h-[20rem] w-[28rem] -translate-x-1/2 rounded-full bg-[color-mix(in_srgb,var(--theme-accent)_16%,transparent)] blur-[100px]"
          aria-hidden="true"
        />
      ) : null}
      {isCenteredHero ? (
        <div
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/8 to-transparent"
          aria-hidden="true"
        />
      ) : null}
      {/* Dot-grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,${isCenteredHero ? '0.06' : '0.1'}) 1px, transparent 1px)`,
          backgroundSize: isCenteredHero ? '28px 28px' : '24px 24px',
        }}
      />
      {isCenteredHero ? (
        <div
          className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0)_30%,rgba(0,0,0,0.05)_100%)]"
          aria-hidden="true"
        />
      ) : null}

      <div className={`relative ${preset.container} py-16 sm:py-24 lg:py-32`}>
        {isCenteredHero ? (
          <div className="mx-auto max-w-5xl">
            {heroText}
            <div className="mx-auto mt-6 max-w-[820px]">{heroVisual}</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className="max-w-2xl">{heroText}</div>
            <div className="relative lg:justify-self-end lg:w-full lg:max-w-[560px]">{heroVisual}</div>
          </div>
        )}
      </div>
    </div>
  );
}
