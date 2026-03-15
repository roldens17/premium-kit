import { LAYOUT_VARIANT_KEYS, type LayoutVariantKey } from '../../layout/layoutRegistry';
import { STYLE_VARIANT_KEYS, type StyleVariantKey } from '../../theme/styleRegistry';
import { NICHE_SLUGS, type NicheSlug } from '../../content/registry';
import { ACTIVE_LAYOUT, getActiveLayout, persistLayout } from '../../config/layoutVariant';
import { ACTIVE_NICHE, getActiveNiche, persistNiche } from '../../config/siteVariant';
import { ACTIVE_STYLE, getActiveStyle, persistStyle } from '../../config/styleVariant';

function formatLabel(value: string) {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function VariantSwitcher() {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return null;
  }

  const activeNiche = getActiveNiche();
  const activeStyle = getActiveStyle();
  const activeLayout = getActiveLayout();

  const handleChange = (key: 'niche' | 'style' | 'layout', nextValue: string) => {
    const params = new URLSearchParams(window.location.search);
    const defaults = {
      niche: ACTIVE_NICHE,
      style: ACTIVE_STYLE,
      layout: ACTIVE_LAYOUT,
    } as const;

    if (key === 'niche') {
      persistNiche(nextValue as NicheSlug);
      if (nextValue === defaults.niche) {
        params.delete('niche');
        params.delete('variant');
      } else {
        params.set('niche', nextValue);
      }
    } else if (key === 'style') {
      persistStyle(nextValue as StyleVariantKey);
      if (nextValue === defaults.style) {
        params.delete('style');
      } else {
        params.set('style', nextValue);
      }
    } else {
      persistLayout(nextValue as LayoutVariantKey);
      if (nextValue === defaults.layout) {
        params.delete('layout');
      } else {
        params.set('layout', nextValue);
      }
    }

    const nextSearch = params.toString();
    window.location.assign(nextSearch ? `${window.location.pathname}?${nextSearch}` : window.location.pathname);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] rounded-xl border border-black/10 bg-white/95 p-3 shadow-xl backdrop-blur">
      <div className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">
        Variant Preview
      </div>
      <div className="space-y-2">
        <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500" htmlFor="niche-switcher">
          Niche
        </label>
        <select
          id="niche-switcher"
          className="min-w-[220px] rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
          value={activeNiche}
          onChange={(event) => handleChange('niche', event.target.value)}
        >
          {NICHE_SLUGS.map((slug) => (
            <option key={slug} value={slug}>
              {formatLabel(slug)}
            </option>
          ))}
        </select>

        <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500" htmlFor="style-switcher">
          Style
        </label>
        <select
          id="style-switcher"
          className="min-w-[220px] rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
          value={activeStyle}
          onChange={(event) => handleChange('style', event.target.value)}
        >
          {STYLE_VARIANT_KEYS.map((styleKey) => (
            <option key={styleKey} value={styleKey}>
              {formatLabel(styleKey)}
            </option>
          ))}
        </select>

        <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500" htmlFor="layout-switcher">
          Layout
        </label>
        <select
          id="layout-switcher"
          className="min-w-[220px] rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
          value={activeLayout}
          onChange={(event) => handleChange('layout', event.target.value)}
        >
          {LAYOUT_VARIANT_KEYS.map((layoutKey) => (
            <option key={layoutKey} value={layoutKey}>
              {formatLabel(layoutKey)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
