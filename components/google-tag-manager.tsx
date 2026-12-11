import Script from "next/script";

// Container ID is public (it ships in page HTML), so a default is safe to commit.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PG33FBK7";

/**
 * Google Tag Manager, loaded in <head> on every page via the root layout.
 * GA4 and any other tags are configured inside the GTM container, not in code.
 */
export function GoogleTagManagerHead() {
  return (
    <Script id="gtm-init" strategy="beforeInteractive">
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}

/** Fallback for visitors with JavaScript disabled; place first inside <body>. */
export function GoogleTagManagerNoScript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
