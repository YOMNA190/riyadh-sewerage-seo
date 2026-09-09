const GOOGLE_ADS_CONVERSION_ID = "AW-18426413831";
const PHONE_CONVERSION_LABEL = "3BBkCNe-hPIcEIeGs9JE";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: Gtag;
  }
}

function getGtag(): Gtag | undefined {
  return typeof window !== "undefined" ? window.gtag : undefined;
}

export function trackPhoneClick(event: MouseEvent, href: string) {
  const gtag = getGtag();
  if (!gtag) return;

  event.preventDefault();
  let navigated = false;
  const navigate = () => {
    if (navigated) return;
    navigated = true;
    window.location.href = href;
  };

  gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_CONVERSION_ID}/${PHONE_CONVERSION_LABEL}`,
    value: 1.0,
    currency: "EGP",
    event_callback: navigate,
  });

  // Do not block the call if the Google tag is unavailable or slow to respond.
  window.setTimeout(navigate, 1000);
}

export function trackWhatsAppClick() {
  const gtag = getGtag();
  if (!gtag) return;

  gtag("event", "whatsapp_click", {
    event_category: "engagement",
    event_label: "WhatsApp contact click",
  });
}

export const GOOGLE_ADS_ID = GOOGLE_ADS_CONVERSION_ID;
