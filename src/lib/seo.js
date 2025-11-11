const SITE_NAME = "LexPrime Advocacia";
const DEFAULT_DESCRIPTION = "LexPrime Advocacia é um escritório full service que combina estratégia jurídica, tecnologia e equipe sênior para proteger empresas em expansão ou em momentos críticos.";
const DEFAULT_IMAGE_PATH = "/og-image.svg";
const DEFAULT_SOCIAL_HANDLES = [
  "https://www.linkedin.com/company/lexprime",
  "https://instagram.com/lexprime",
  "https://youtube.com/@lexprime",
];

function getEnvSiteUrl() {
  return (import.meta.env.VITE_SITE_URL || "https://seu-dominio.com").replace(/\/+$/, "");
}

export function getSiteUrl() {
  return getEnvSiteUrl();
}

export function getSocialImage() {
  const override = import.meta.env.VITE_SOCIAL_IMAGE;
  const host = getSiteUrl();
  const path = override || DEFAULT_IMAGE_PATH;
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  return `${host}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getSiteName() {
  return SITE_NAME;
}

export function getDefaultDescription() {
  return DEFAULT_DESCRIPTION;
}

export function buildOrganizationSchema() {
  const host = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: host,
    logo: `${host}/logo1.svg`,
    sameAs: DEFAULT_SOCIAL_HANDLES,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+551132898956",
        email: "contato@lexprime.com.br",
        availableLanguage: ["Português"],
      },
    ],
  };
}

export function buildWebSiteSchema() {
  const host = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: host,
    potentialAction: {
      "@type": "SearchAction",
      target: `${host}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
