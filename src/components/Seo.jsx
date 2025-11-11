import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  getDefaultDescription,
  getSiteName,
  getSiteUrl,
  getSocialImage,
} from "../lib/seo";

const DEFAULT_TYPE = "website";
const JSONLD_ID = "lexprime-structured-data";

function upsertMeta({ name, property, content }) {
  const selector = property
    ? `meta[property="${property}"]`
    : `meta[name="${name}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  if (property) {
    element.setAttribute("property", property);
  } else if (name) {
    element.setAttribute("name", name);
  }
  element.setAttribute("content", content);
}

function upsertLink({ rel, href, attributes = {} }) {
  const selector = `link[rel="${rel}"]${attributes.hreflang ? `[hreflang="${attributes.hreflang}"]` : ""}`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    if (attributes.hreflang) {
      element.setAttribute("hreflang", attributes.hreflang);
    }
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
  Object.entries(attributes)
    .filter(([key]) => key !== "hreflang")
    .forEach(([key, value]) => element.setAttribute(key, value));
}

function updateStructuredData(entries) {
  if (typeof document === "undefined") {
    return;
  }
  let script = document.getElementById(JSONLD_ID);
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = JSONLD_ID;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(entries);
}

export function Seo({
  title,
  description,
  image,
  type = DEFAULT_TYPE,
  structuredData = [],
}) {
  const location = useLocation();

  useEffect(() => {
    const siteUrl = getSiteUrl();
    const currentPath = location.pathname === "/" ? "/" : location.pathname;
    const canonical = `${siteUrl}${currentPath}`;
    const finalTitle = title
      ? `${title} | ${getSiteName()}`
      : `${getSiteName()} — Advocacia Full Service`;
    const metaDescription = description || getDefaultDescription();
    const metaImage = image || getSocialImage();
    const robotsContent =
      import.meta.env.MODE === "production" ? "index,follow" : "noindex,nofollow";

    document.title = finalTitle;

    upsertMeta({ name: "description", content: metaDescription });
    upsertMeta({ property: "og:title", content: finalTitle });
    upsertMeta({ property: "og:description", content: metaDescription });
    upsertMeta({ property: "og:type", content: type });
    upsertMeta({ property: "og:url", content: canonical });
    upsertMeta({ property: "og:image", content: metaImage });
    upsertMeta({ property: "og:site_name", content: getSiteName() });
    upsertMeta({ property: "og:locale", content: "pt_BR" });
    upsertMeta({ name: "twitter:card", content: "summary_large_image" });
    upsertMeta({ name: "twitter:title", content: finalTitle });
    upsertMeta({ name: "twitter:description", content: metaDescription });
    upsertMeta({ name: "twitter:image", content: metaImage });
    upsertMeta({ name: "twitter:site", content: "@lexprime" });
    upsertMeta({ name: "robots", content: robotsContent });
    upsertMeta({ property: "og:image:alt", content: finalTitle });

    upsertLink({ rel: "canonical", href: canonical });
    upsertLink({ rel: "alternate", href: canonical, attributes: { hreflang: "pt-BR" } });
    upsertLink({ rel: "alternate", href: canonical, attributes: { hreflang: "x-default" } });

    const normalizedStructuredData = Array.isArray(structuredData)
      ? structuredData
      : [structuredData];
    const jsonLdPayload = [
      buildWebSiteSchema(),
      buildOrganizationSchema(),
      ...normalizedStructuredData,
    ];
    updateStructuredData(jsonLdPayload);
  }, [title, description, image, type, structuredData, location.pathname]);

  return null;
}
