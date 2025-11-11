const GA_ID = import.meta.env.VITE_GTAG_ID;
export const GTM_ID = import.meta.env.VITE_GTM_ID;
export const ENABLE_GTM =
  import.meta.env.VITE_ENABLE_GTM === "true" && Boolean(GTM_ID);
const IS_PRODUCTION = import.meta.env.MODE === "production";
const ANALYTICS_STORAGE_KEY = "lexprime-analytics-consent";
let consentState = "denied";
let analyticsInitialized = false;

function ensureDataLayer() {
  if (typeof window === "undefined") {
    return;
  }
  window.dataLayer = window.dataLayer || [];
}

function shouldReport() {
  return IS_PRODUCTION && consentState === "granted";
}

function persistConsent(status) {
  consentState = status === "granted" ? "granted" : "denied";
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(ANALYTICS_STORAGE_KEY, consentState);
}

function loadScript(src, options = {}) {
  if (typeof document === "undefined") {
    return;
  }
  if (document.querySelector(`script[src="${src}"]`)) {
    return;
  }
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  Object.entries(options).forEach(([key, value]) => script.setAttribute(key, value));
  document.head.appendChild(script);
}

function initGtag() {
  if (!GA_ID || typeof window === "undefined") {
    return;
  }
  ensureDataLayer();
  window.dataLayer.push({ event: "gtag.js" });
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false });
}

function initGtm() {
  if (!GTM_ID || typeof window === "undefined") {
    return;
  }
  ensureDataLayer();
  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
}

export function initAnalyticsService() {
  if (analyticsInitialized) {
    return;
  }
  analyticsInitialized = true;
  ensureDataLayer();
  const stored =
    typeof window !== "undefined"
      ? window.localStorage.getItem(ANALYTICS_STORAGE_KEY)
      : null;
  consentState = stored === "granted" ? "granted" : "denied";
  if (ENABLE_GTM) {
    initGtm();
  } else {
    initGtag();
  }
  applyConsent(consentState);
}

export function applyConsent(status) {
  persistConsent(status);
  if (typeof window === "undefined") {
    return;
  }
  ensureDataLayer();
  const consentMode = consentState === "granted" ? "granted" : "denied";
  window.dataLayer.push({
    event: "consent_update",
    consent_state: consentMode,
  });
  if (window.gtag) {
    window.gtag("consent", "update", {
      ad_storage: consentMode,
      analytics_storage: consentMode,
    });
  }
}

export function trackPageViewService(path) {
  if (typeof window === "undefined") {
    return;
  }
  ensureDataLayer();
  window.dataLayer.push({
    event: "page_view",
    page_path: path,
    consent_state: consentState,
  });
  if (shouldReport() && window.gtag) {
    window.gtag("event", "page_view", { page_path: path });
  }
}

export function trackEventService(name, params = {}) {
  if (typeof window === "undefined") {
    return;
  }
  ensureDataLayer();
  window.dataLayer.push({
    event: name,
    ...params,
    consent_state: consentState,
  });
  if (shouldReport() && window.gtag) {
    window.gtag("event", name, params);
  }
}

export function getStoredConsent() {
  if (typeof window === "undefined") {
    return "denied";
  }
  return window.localStorage.getItem(ANALYTICS_STORAGE_KEY) === "granted"
    ? "granted"
    : "denied";
}
