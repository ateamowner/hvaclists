import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { AdSenseLoader } from "@/components/adsense-loader";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyMobileCta } from "@/components/sticky-mobile-cta";
import { GaScript } from "@/components/ga-script";
import { site } from "@/config/site";
import "./globals.css";
import { shareImage } from "@/lib/share-meta";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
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
  "--input": site.theme.border,
  "--ring": site.theme.ring,
  "--destructive": "#8b1e1e",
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
      className={`${sans.variable} ${serif.variable} h-full scroll-smooth antialiased`}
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
