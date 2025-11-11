import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageViewService as trackPageView } from "../lib/analyticsService";

export function usePageView() {
  const location = useLocation();

  useEffect(() => {
    const path = `${location.pathname}${location.search}`;
    trackPageView(path);
  }, [location.pathname, location.search]);
}
