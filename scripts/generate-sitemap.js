/* eslint-env node */

import fs from "fs";
import path from "path";

const baseUrl = (process.env.VITE_SITE_URL || process.env.SITE_URL || "https://seu-dominio.com").replace(/\/+$/, "");
const routes = ["/", "/about"];
const now = new Date().toISOString();

const urlEntries = routes
  .map((route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${route === "/" ? "1.0" : "0.8"}</priority>\n  </url>`)
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;

const robots = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`;

const publicPath = path.resolve(process.cwd(), "public");
fs.mkdirSync(publicPath, { recursive: true });
fs.writeFileSync(path.join(publicPath, "sitemap.xml"), sitemap + "\n");
fs.writeFileSync(path.join(publicPath, "robots.txt"), robots);
console.info("robots.txt e sitemap.xml atualizados para", baseUrl);
