# Theme (pilot): shared *lists style system

This site uses the shared look piloted on PlumberLists (plumberlists #68) across the *lists directories
(plumberlists, hvaclists, roofinglists, solarlists). The style system is
shared. Each site keeps its own identity: accent color, logo mark and hero art.

## Where things live

| What | File |
| --- | --- |
| Theme tokens (identity + palette) | `src/theme/tokens.ts` |
| Logo mark (inline SVG icon + split wordmark) | `src/theme/logo-mark.tsx` |
| Hero illustration (CSS/SVG, no photos) | `src/theme/hero-art.tsx` |
| Type scale, fonts, pill buttons, grain, glow | `src/app/globals.css` |
| Shared theme layer (headings, pills, cards, fields over older component classes) | `src/theme/theme.css` |
| Font loading + CSS variables from tokens | `src/app/layout.tsx` |

`src/config/site.ts` re-exports the tokens as `site.theme`, so existing code
keeps working.

## Style system (keep the same on every site)

- Dark canvas: background `#0A1016`, cards `#111A23`, ink `#EEF2F5`,
  muted text `#97A6B3`, hairline borders `#24323F`, field borders `#34485A`.
- Type: Anton for display headings (uppercase, condensed), Instrument Serif
  italic for the hero subline, JetBrains Mono for eyebrows, labels, nav and
  buttons (uppercase, tracked), Montserrat for body copy. All load through
  `next/font/google` (self-hosted at build, no runtime Google Fonts call).
- Buttons are pills (`.type-button` + `rounded-full`): filled accent for the
  main action, hairline outline for the secondary one.
- Cards: 6px radius (`rounded-card`), hairline border, accent border on hover.
- Hero: full-bleed band with a radial accent glow, a static grain overlay and
  the site's SVG art. City and service pages get the same glow behind the
  heading.

## Identity (change per site)

HVACLists values in `themeTokens.identity`:

| Token | Value | Use |
| --- | --- | --- |
| `accent` | `#2CD4C0` (ice teal) | buttons, links, logo "LISTS", focus ring |
| `accentSoft` | `#9BEDE3` | button hover, hero highlights |
| `accentDeep` | `#0B5550` | hero radial glow |
| `accentForeground` | `#03201D` | text on accent buttons |
| `featured` | `#B8A9FF` (frost lavender) / fg `#1A1240` | "Featured (paid placement)" badge |
| `logoWords` | `["HVAC", "Lists"]` | split wordmark |
| `logoIcon` | `fan` | a three-blade fan inside a rounded square with a center hub |
| `heroArt` | `airflow` | airflow streamlines, a fan ring with blades, a thermostat dial |

Other sites: PlumberLists `#3AB4F2` water blue, HVACLists `#2CD4C0` ice teal,
RoofingLists `#DB6650` red clay, SolarLists `#F4C430` sun gold.

## Porting to another *lists site

1. Copy `src/theme/` (incl. `theme.css`), `src/app/globals.css`, and the
   font/`themeVars` block plus the `@/theme/theme.css` import in
   `src/app/layout.tsx`.
2. Edit `themeTokens.identity` only: new accent family, `logoWords`, and
   replace the icon path in `logo-mark.tsx` and the art in `hero-art.tsx`
   (e.g. a flame/snowflake for HVAC, a roof ridge for roofing, a sun/panel
   grid for solar).
3. Apply the same component class changes (headings, pills, cards) as this PR.
4. Run the parity check: same page count, titles, canonicals, JSON-LD,
   headings, links, form actions, lead attributes, gtag and AdSense code.

## Rules this theme must not break

- No A Team branding, phone or services on any directory.
- No copy changes, "Best" stays in titles/H1s only.
- Forms keep posting to FormSubmit; no visible inbox address or mailto.
- GA4, lead-tracking attributes, AdSense loader and the bottom AdSlot stay.
