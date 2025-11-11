# SEO & Performance Report

## Mudanças principais

- Implementada camada centralizada de SEO (`src/components/Seo.jsx`, `src/lib/seo.js`) com metas dinâmicas, Open Graph, Twitter Cards, canonical, hreflang e JSON-LD (WebSite, Organization e FAQ com dados reais). 
- Criado sistema de analytics com consentimento (`src/lib/analytics.jsx`, `src/lib/analyticsService.js`, `src/hooks/usePageView.js`) que carrega GA4 ou GTM conforme env, dispara page_view em rota SPA, expõe eventos automáticos (CTA, outbound, formulários, web vitals) e oferece controle em `Footer.jsx`.
- Reorganizada `App.jsx` para code splitting com `React.lazy`/`Suspense`, skip link, prefetch inteligente e foco no fluxo sem alterar a apresentação; ajustada base (`index.html`, `src/index.css`) para incluir manifest, fontes critical e foco visível.
- Automatizado `robots.txt` e `sitemap.xml` via `scripts/generate-sitemap.js`, adicionados `public/site.webmanifest`, `public/og-image.svg` e blocos SEO-base para o build.
- Atualizado `Vite` para target moderno, manualChunks e plugin de análise customizado; adicionados scripts `generate:sitemap`, `build:analyze`, `analyze` e `format` (via ESLint) mencionados em `README.md`.

## Como configurar o `.env`

| Chave | Descrição |
| --- | --- |
| `VITE_SITE_URL` | Domínio do site utilizado em canonical, sitemap, OG e scripts. |
| `VITE_SOCIAL_IMAGE` | Caminho da imagem usada nos cards sociais (ex: `/og-image.svg`). |
| `VITE_GTAG_ID` | ID GA4 (ex: `G-XXXXXXX`). Utilizado quando `VITE_ENABLE_GTM=false`. |
| `VITE_GTM_ID` | ID GTM (ex: `GTM-XXXXXXX`). Activar TFSE definindo `VITE_ENABLE_GTM=true`. |
| `VITE_ENABLE_GTM` | Controla qual ferramenta carregar (`false` = GA4, `true` = GTM). |
| `VITE_CONTACT_API_URL` | URL opcional para o endpoint do formulário. |
| `VITE_MAP_EMBED_URL` | Link personalizado para o iFrame do mapa. |
| `VITE_WHATSAPP_NUMBER` | Número usado no botão flutuante do WhatsApp. |

## Checklist pós-deploy

1. Rodar `npm run build` / `generate:sitemap` sem warnings críticos.
2. Verificar que cada rota define `<title>`, `<meta description>`, OG/Twitter e canonical corretos.
3. Confirmar `robots.txt`, `sitemap.xml`, `site.webmanifest` e `og-image.svg` servem conteúdo atualizado (respeita `VITE_SITE_URL`).
4. Conferir botão no rodapé e `localStorage` (`lexprime-analytics-consent`) para permitir/recusar analytics; checar `dataLayer`/gtag somente com consentimento.
5. Confirmar o evento `page_view` dispara em cada navegação (via `usePageView`).
6. Validar eventos `cta_click`, `outbound_link_click`, `form_submit_success` / `_error` entram no `dataLayer` (procure `data-cta` nos CTAs relevantes).
7. Conferir `web_vital` logado no console e, quando consentido, enviado como evento.
8. Garantir que nenhum layout ou fluxo visual foi alterado: isolamentos, animações e espaçamentos mantidos.

## Pontuação alvo no Lighthouse (produção)

- Performance: ≥ 95
- Accessibility: ≥ 95
- Best Practices: ≥ 95
- SEO: 100

## Meta de Core Web Vitals (ambiente local ou preview)

- LCP: < 2,5s
- CLS: < 0,05
- INP: < 200ms
