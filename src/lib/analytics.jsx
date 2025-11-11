/* eslint-disable react-refresh/only-export-components */

import { useContext, createContext, useEffect, useMemo, useState } from "react";
import { getSiteUrl } from "./seo";
import { startWebVitals } from "./performance";
import {
  applyConsent,
  ENABLE_GTM,
  getStoredConsent,
  GTM_ID,
  initAnalyticsService,
  trackEventService,
} from "./analyticsService";

const AnalyticsContext = createContext({
  consent: "denied",
  setConsent: () => {},
  toggleConsent: () => {},
});

export function useAnalyticsConsent() {
  return useContext(AnalyticsContext);
}

export function AnalyticsProvider({ children }) {
  const [consent, setConsent] = useState(getStoredConsent);

  useEffect(() => {
    initAnalyticsService();
  }, []);

  useEffect(() => {
    applyConsent(consent);
  }, [consent]);

  useEffect(() => {
    const { stop } = startWebVitals((metric) => {
      trackEventService("web_vital", {
        metric_name: metric.name,
        value: Number(metric.value.toFixed(1)),
        label: metric.rating || "n/a",
      });
    });
    return () => stop();
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return undefined;
    }
    const siteOrigin = new URL(getSiteUrl()).origin;
    const handleClick = (event) => {
      const target = event.target?.closest?.("a, button");
      if (!target) {
        return;
      }
      const ctaLabel = target.dataset?.cta;
      if (ctaLabel) {
        trackEventService("cta_click", {
          label: ctaLabel,
          text: target.textContent?.trim().slice(0, 80),
        });
      }
      if (target.tagName === "A") {
        const href = target.getAttribute("href");
        if (
          href &&
          /^https?:\/\//.test(href) &&
          !href.startsWith(siteOrigin)
        ) {
          trackEventService("outbound_link_click", { destination: href });
        }
      }
    };
    const listenerOptions = { capture: true, passive: true };
    document.addEventListener("click", handleClick, listenerOptions);
    return () => {
      document.removeEventListener("click", handleClick, listenerOptions);
    };
  }, []);

  const contextValue = useMemo(
    () => ({
      consent,
      setConsent,
      toggleConsent: () =>
        setConsent((prev) => (prev === "granted" ? "denied" : "granted")),
    }),
    [consent]
  );

  return (
    <AnalyticsContext.Provider value={contextValue}>
      {children}
      {ENABLE_GTM && GTM_ID && (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            aria-hidden="true"
          />
        </noscript>
      )}
    </AnalyticsContext.Provider>
  );
}
