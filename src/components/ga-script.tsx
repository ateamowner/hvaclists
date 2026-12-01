import Script from "next/script";
import { LeadTracker } from "@/components/lead-tracker";
import { GA_MEASUREMENT_ID } from "@/lib/tracking";

/**
 * Loads gtag.js only when NEXT_PUBLIC_GA_ID is a valid G- measurement ID.
 * Renders nothing when the ID is unset, so local and pre-setup builds stay clean.
 */
export function GaScript() {
  const id = GA_MEASUREMENT_ID;
  if (!id) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
      <LeadTracker />
    </>
  );
}
