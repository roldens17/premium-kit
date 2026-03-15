# Premium Service Business Website Template

A Vite + React + TypeScript template bundle for local service businesses with three independent switches:

- `ACTIVE_NICHE` for business content and niche color palette
- `ACTIVE_STYLE` for reusable visual presentation
- `ACTIVE_LAYOUT` for homepage hero structure

This lets one codebase produce many combinations without duplicating components.

## Run The Project

Install dependencies:

```bash
npm install
```

Start local development:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Switch Business Niche

Edit [src/config/siteVariant.ts](src/config/siteVariant.ts).

```ts
// SWITCH NICHE HERE
export const ACTIVE_NICHE = 'plumbing';
```

This changes the active niche content plus the niche-specific color theme.

## Switch Design Style

Edit [src/config/styleVariant.ts](src/config/styleVariant.ts).

```ts
// SWITCH STYLE HERE
export const ACTIVE_STYLE = 'modern-corporate';
```

Available styles:

- `modern-corporate`: clean, polished, restrained, and professional
- `bold-contractor`: higher contrast, heavier headings, stronger CTA energy
- `friendly-local`: softer, rounder, and more approachable for family-oriented services

## Switch Homepage Layout

Edit [src/config/layoutVariant.ts](src/config/layoutVariant.ts).

```ts
// SWITCH LAYOUT HERE
export const ACTIVE_LAYOUT = 'split-hero';
```

Available layouts:

- `split-hero`: two-column hero with copy on the left and visual/stat content on the right
- `centered-hero`: centered hero copy with the visual support block below

## How The 3 Switches Work Together

- `ACTIVE_NICHE` selects the content registry entry in `src/content/niches/*` and the niche color palette in `src/theme/themes/*`
- `ACTIVE_STYLE` selects the reusable visual token set in `src/theme/styles/*`
- `ACTIVE_LAYOUT` selects the homepage layout variant in `src/layout/layoutRegistry.ts`

The app resolves all three once at the app boundary, then shared components read the combined variant context.

## Where To Edit Niche Content

Edit the niche files in `src/content/niches/`.

Examples:

- `src/content/niches/plumbing.ts`
- `src/content/niches/hvac.ts`
- `src/content/niches/cleaning.ts`

The content builder in `src/content/siteContent.ts` turns those niche records into the shared section content used by the UI.

## Where To Edit Style Presets

Edit the style token files in `src/theme/styles/`.

- `src/theme/styles/modern-corporate.ts`
- `src/theme/styles/bold-contractor.ts`
- `src/theme/styles/friendly-local.ts`

Each file includes `// EDIT STYLE TOKENS HERE` comments so template buyers can adjust buttons, cards, nav styles, hero presentation, spacing, and other reusable classes in one place.

## Architecture Overview

Core variant files:

- `src/config/siteVariant.ts`
- `src/config/styleVariant.ts`
- `src/config/layoutVariant.ts`

Registries:

- `src/content/registry.ts`
- `src/theme/registry.ts`
- `src/theme/styleRegistry.ts`
- `src/layout/layoutRegistry.ts`

Resolved app wiring:

- `src/app/variantContext.tsx`
- `src/app/App.tsx`

## Notes For Buyers

- Keep niche edits in the niche content files whenever possible.
- Keep visual edits in the style files whenever possible.
- Keep layout edits in the layout registry and hero component whenever possible.
- In development mode, the floating preview switcher lets you test niche/style/layout combinations without editing files.

## Deploying

Any static host will work after `npm run build`. Upload the generated `dist/` folder to Netlify, Vercel, Cloudflare Pages, or your preferred static hosting provider.
