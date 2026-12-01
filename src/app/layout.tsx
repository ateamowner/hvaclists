import type { Metadata } from "next";
import { Anton, Instrument_Serif, JetBrains_Mono, Montserrat } from "next/font/google";
import { AdSenseLoader } from "@/components/adsense-loader";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyMobileCta } from "@/components/sticky-mobile-cta";
import { GaScript } from "@/components/ga-script";
import { site } from "@/config/site";
import "./globals.css";
import "@/theme/theme.css";
import { shareImage } from "@/lib/share-meta";

// Fonts for the shared *lists style system (see docs/theme.md).
const sans = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Best HVAC Companies in Dayton & Miami Valley | ${site.name}`,
    template: `%s`,
  },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage.url],
  },
};

const themeVars = Object.entries({
  "--background": site.theme.background,
  "--foreground": site.theme.foreground,
  "--card": site.theme.card,
  "--card-foreground": site.theme.foreground,
  "--primary": site.theme.primary,
  "--primary-foreground": site.theme.primaryForeground,
  "--secondary": site.theme.muted,
  "--secondary-foreground": site.theme.foreground,
  "--muted": site.theme.muted,
  "--muted-foreground": site.theme.mutedForeground,
  "--accent": site.theme.accent,
  "--accent-foreground": site.theme.accentForeground,
  "--border": site.theme.border,
  "--input": site.theme.input,
  "--ring": site.theme.ring,
  "--destructive": "#ff7a7a",
  "--accent-soft": site.theme.accentSoft,
  "--accent-deep": site.theme.accentDeep,
  "--shadow-card-token": site.theme.shadow,
  "--radius-token": site.theme.radius,
})
  .map(([key, value]) => `${key}: ${value}`)
  .join("; ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${serif.variable} ${mono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        {/*
          Bing Webmaster Tools (msvalidate.01):
          Anthony must add hvaclists.com in Bing Webmaster Tools and paste the
          real verification code here as:
            <meta name="msvalidate.01" content="PASTE_CODE_FROM_BING" />
          Do not invent a code.
        */}
        {/*
          Google site verification:
          HTML file already ships at /googled3ae2edf58b5b2f8.html.
          If Bing/Google asks for a meta tag instead, paste the real
          google-site-verification content here. Do not invent a code.
        */}
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <AdSenseLoader />
        <style>{`:root { ${themeVars}; }`}</style>
        <GaScript />
        <SiteHeader />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <SiteFooter />
        <StickyMobileCta />
      </body>
    </html>
  );
}
