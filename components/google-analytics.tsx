import Script from "next/script";

// GA4 Measurement IDs are public (they ship in page HTML), so a default is safe to commit.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-PTJD3QPHFT";

/**
 * Google Analytics 4 (gtag.js). Rendered once in the root layout so every page is tracked.
 * Client-side route changes are counted by GA4 Enhanced Measurement ("Page changes based on
 * browser history events"), which is on by default.
 * Override the ID with NEXT_PUBLIC_GA_MEASUREMENT_ID if needed.
 */
export function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
