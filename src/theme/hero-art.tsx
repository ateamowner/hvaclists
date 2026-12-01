/**
 * HVACLists hero illustration: pure CSS/SVG (no photos, no licensing).
 * Airflow streamlines, a large fan ring with blades and a thermostat dial with tick marks, over an accent radial glow
 * and static grain, all drawn from theme tokens. Decorative only.
 */
export function HeroArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <svg
        className="absolute right-[-30%] top-1/2 h-[115%] w-auto -translate-y-1/2 opacity-[0.45] sm:right-[-8%] lg:right-[2%]"
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g stroke="var(--primary)" strokeWidth="1.3" strokeLinecap="round" opacity=".55">
          <path d="M-20 140c80-30 140 30 220 0s140-30 220 0 140 30 220 0" />
          <path d="M-20 190c80-30 140 30 220 0s140-30 220 0 140 30 220 0" opacity=".7" />
          <path d="M-20 470c80-30 140 30 220 0s140-30 220 0 140 30 220 0" opacity=".7" />
          <path d="M-20 520c80-30 140 30 220 0s140-30 220 0 140 30 220 0" opacity=".45" />
        </g>
        <g transform="translate(420 320)">
          <circle r="150" stroke="var(--primary)" strokeWidth="1.4" opacity=".6" />
          <circle r="118" stroke="var(--primary)" strokeWidth="1" opacity=".35" strokeDasharray="2 9" />
          <g fill="var(--primary)" opacity=".22">
            <path d="M0 0c-8-38-2-74 30-90 26-13 48 12 31 36C48 -36 26 -18 0 0Z" />
            <path d="M0 0c38-8 74 2 88 34 12 27-15 46-37 30C34 52 18 28 0 0Z" transform="rotate(5)" />
            <path d="M0 0c-26 29-60 43-90 25-26-16-12-47 16-45C-50 -18 -26 -8 0 0Z" />
          </g>
          <circle r="16" fill="var(--background)" stroke="var(--primary)" strokeWidth="1.6" />
        </g>
        <g transform="translate(150 330)" stroke="var(--accent-soft)" opacity=".35">
          <circle r="56" strokeWidth="1.2" />
          <path d="M0 -56v10M0 46v10M-56 0h10M46 0h10M-40 -40l7 7M33 33l7 7M40 -40l-7 7M-33 33l-7 7" strokeWidth="1.2" />
          <path d="M0 0 24 -24" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
      <div className="grain absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
