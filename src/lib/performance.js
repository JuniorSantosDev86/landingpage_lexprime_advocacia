export function startWebVitals(onReport = () => {}) {
  if (typeof window === "undefined" || typeof PerformanceObserver === "undefined") {
    return { stop: () => {} };
  }

  const observers = [];
  let clsTotal = 0;

  const record = (name, value, rating) => {
    const rounded = Number(value.toFixed(2));
    console.info(`[Web Vitals] ${name} → ${rounded}ms (${rating})`);
    onReport({ name, value: rounded, rating });
  };

  try {
    const lcpObserver = new PerformanceObserver((entryList) => {
      entryList.getEntries().forEach((entry) => {
        const value = entry.renderTime || entry.loadTime;
        if (value) {
          record("LCP", value, value <= 2500 ? "good" : "needs-improvement");
        }
      });
    });
    lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
    observers.push(lcpObserver);
  } catch (error) {
    console.warn("Web Vitals: LCP observer unavailable", error);
  }

  try {
    const clsObserver = new PerformanceObserver((entryList) => {
      entryList.getEntries().forEach((entry) => {
        if (!entry.hadRecentInput) {
          clsTotal += entry.value;
          const rating = clsTotal <= 0.1 ? "good" : clsTotal <= 0.25 ? "needs-improvement" : "poor";
          record("CLS", clsTotal, rating);
        }
      });
    });
    clsObserver.observe({ type: "layout-shift", buffered: true });
    observers.push(clsObserver);
  } catch (error) {
    console.warn("Web Vitals: CLS observer unavailable", error);
  }

  try {
    const fidObserver = new PerformanceObserver((entryList) => {
      entryList.getEntries().forEach((entry) => {
        const value = entry.processingStart
          ? entry.processingStart - entry.startTime
          : entry.duration;
        if (value) {
          const rating = value <= 200 ? "good" : value <= 500 ? "needs-improvement" : "poor";
          record("INP", value, rating);
        }
      });
    });
    fidObserver.observe({ type: "first-input", buffered: true });
    observers.push(fidObserver);
  } catch (error) {
    console.warn("Web Vitals: INP observer unavailable", error);
  }

  return {
    stop: () => observers.forEach((observer) => observer.disconnect()),
  };
}
