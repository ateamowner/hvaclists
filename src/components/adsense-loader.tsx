import Script from "next/script";

/**
 * Loads the AdSense script only when NEXT_PUBLIC_ADSENSE_CLIENT is set at
 * build time (ca-pub-xxxxxxxxxxxxxxxx). Renders nothing otherwise.
 */
export function AdSenseLoader() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!client) return null;

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
