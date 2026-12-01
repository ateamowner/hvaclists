/**
 * HVACLists theme tokens: the ONE file to edit for this site's identity.
 * See docs/theme.md. The shared *lists style system (dark canvas, Anton
 * display type, Instrument Serif italic accents, JetBrains Mono labels,
 * Montserrat body, pill buttons, hairline cards) lives in globals.css and
 * src/theme/theme.css and stays the same on every *lists site.
 */

export const themeTokens = {
  /** Identity: ice teal accent family. */
  identity: {
    /** Main accent: buttons, links, logo half, focus ring. */
    accent: "#2CD4C0",
    /** Lighter accent: hovers and hero highlights. */
    accentSoft: "#9BEDE3",
    /** Deep accent: hero radial glow. */
    accentDeep: "#0B5550",
    /** Text on accent buttons. */
    accentForeground: "#03201D",
    /** Featured (paid placement) badge: frost lavender. */
    featured: "#B8A9FF",
    featuredForeground: "#1A1240",
    /** Wordmark halves; the second uses the accent. */
    logoWords: ["HVAC", "Lists"] as const,
    /** Logo icon: a three-blade fan inside a rounded square with a small center hub (see logo-mark.tsx). */
    logoIcon: "fan" as const,
    /** Hero: CSS/SVG illustration, no photo: airflow streamlines, a large fan ring with blades and a thermostat dial with tick marks. */
    heroArt: "airflow" as const,
  },
  /** Shared palette (dark canvas). Keep identical across the *lists sites. */
  palette: {
    background: "#0A1016",
    foreground: "#EEF2F5",
    card: "#111A23",
    muted: "#16222D",
    mutedForeground: "#97A6B3",
    border: "#24323F",
    /** Form field borders: a step lighter than hairlines. */
    input: "#34485A",
    shadow: "0 18px 40px rgba(0,0,0,.35)",
    radius: "6px",
  },
} as const;

const t = themeTokens;

/** Flattened shape consumed by layout.tsx and older components (site.theme). */
export const siteTheme = {
  background: t.palette.background,
  foreground: t.palette.foreground,
  card: t.palette.card,
  primary: t.identity.accent,
  primaryForeground: t.identity.accentForeground,
  muted: t.palette.muted,
  mutedForeground: t.palette.mutedForeground,
  accent: t.identity.featured,
  accentForeground: t.identity.featuredForeground,
  border: t.palette.border,
  input: t.palette.input,
  featured: t.identity.featured,
  exclusive: t.identity.accentDeep,
  footerStrip: t.palette.muted,
  ring: t.identity.accent,
  radius: t.palette.radius,
  shadow: t.palette.shadow,
  accentSoft: t.identity.accentSoft,
  accentDeep: t.identity.accentDeep,
} as const;
