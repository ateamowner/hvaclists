import { themeTokens } from "@/theme/tokens";

/**
 * HVACLists logo: a three-blade fan inside a rounded square with a small center hub, plus a split wordmark
 * ("HVAC" in ink, "LISTS" in the accent). The text content
 * stays "HVACLists" for screen readers and crawlers.
 */
export function LogoIcon({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="none" stroke="var(--primary)" strokeWidth="1.6" />
      <g fill="var(--primary)">
        <path d="M16 16c-1.2-3.6-.6-7 2.4-8.6 2.6-1.3 4.6 1.3 3 3.6-1.3 1.9-3.3 3.3-5.4 5Z" />
        <path d="M16 16c3.7-.8 7 .3 8.3 3.4 1.1 2.7-1.7 4.5-3.8 2.7-1.7-1.5-3-3.6-4.5-6.1Z" />
        <path d="M16 16c-2.5 2.8-5.7 4.1-8.6 2.4-2.5-1.5-1.2-4.6 1.5-4.4 2.3.2 4.6 1 7.1 2Z" />
      </g>
      <circle cx="16" cy="16" r="2.2" fill="var(--background)" stroke="var(--primary)" strokeWidth="1.4" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  const [first, second] = themeTokens.identity.logoWords;
  return (
    <span className={`font-display uppercase leading-none tracking-[0.06em] ${className}`}>
      <span>{first}</span>
      <span className="text-primary">{second}</span>
    </span>
  );
}
