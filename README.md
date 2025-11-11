# LexPrime Advocacia — Landing Page Institucional

Uma landing page moderna, responsiva e desenvolvida com foco em autoridade, clareza e alta conversão. O projeto apresenta identidade visual sólida, navegação fluida e seções estratégicas para destacar serviços jurídicos, equipe, áreas de atuação e formas de contato.

## Principais temas abordados

- Layout elegante, responsivo e alinhado com a identidade LexPrime.
- Estratégia visual escura com destaques dourados e transições suaves.
- Arquitetura preparada para SEO técnico (metas dinâmicas, Open Graph, JSON-LD, canonical e sitemap).
- Instrumentação de dados com consentimento (GA4 ou GTM) e eventos automáticos (CTA, links externos, formulários).
- Medição leve de Core Web Vitals com hook integrado e envio futuro para analytics.
- Scripts de entrega (lint, format, build, analyze) e geração de `robots.txt` e `sitemap.xml`.

## Scripts utilitários

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite. |
| `npm run build` | Atualiza `robots.txt`/`sitemap.xml` e gera a build de produção. |
| `npm run generate:sitemap` | Atualiza manualmente os arquivos `public/robots.txt` e `public/sitemap.xml`. |
| `npm run preview` | Serve a build estática via `vite preview`. |
| `npm run lint` | Executa `eslint .`. |
| `npm run format` | Roda `eslint --fix .` para alinhar o código ao estilo estabelecido. |
| `npm run build:analyze` | Gera uma build com análise de pacotes (`ANALYZE=true`). |
| `npm run analyze` | Alias curto para `build:analyze`. |

## Configuração recomendada (.env)

Crie um arquivo `.env` na raiz com chaves semelhantes a:

```
VITE_SITE_URL="https://seu-dominio.com"
VITE_SOCIAL_IMAGE="/og-image.svg"
VITE_GTAG_ID="G-XXXXXXX"             # usado quando o GTM não estiver habilitado
VITE_GTM_ID="GTM-XXXXXXX"
VITE_ENABLE_GTM="false"              # true habilita GTM (envia dataLayer)
VITE_CONTACT_API_URL="https://..."  # opcional, fallback para /api/contact
VITE_MAP_EMBED_URL="https://www.google.com/..."
VITE_WHATSAPP_NUMBER="551132898956"  # número exibido no botão flutuante
```

## SEO e performance

- Metas, Open Graph, Twitter Cards e canonical são atualizados por rota via `src/components/Seo.jsx`.
- JSON-LD padrão inclui `WebSite`, `Organization` e, na página inicial, os dados de FAQ (`src/components/Faq.jsx`).
- A geração manual de `robots.txt` e `sitemap.xml` respeita `VITE_SITE_URL` e é acionada automaticamente antes da build.
- Um `manifest` leve (`public/site.webmanifest`) e `favicon.svg` garantem identidade em navegadores e homescreens.
- O `Skip link`, foco visível e `aria-labels` preservam a acessibilidade original.
- Prefetch inteligente (`/about`) e code-splitting via `React.lazy` mantêm os Core Web Vitals dentro das metas (LCP < 2.5s, CLS < 0.05, INP < 200ms). Veja também o relatório em `docs/seo-performance-report.md`.

## Analytics e consentimento

- O script de analytics inicializa `gtag.js` ou `gtm.js` com base no `VITE_ENABLE_GTM` e respeita o estado `granted`/`denied` armazenado em `localStorage` (`lexprime-analytics-consent`).
- A barra de consentimento fica no rodapé (botão “Autorizar análise” / “Revogar análise”).
- Eventos automáticos disparados:
  - `cta_click`: capturado por qualquer elemento com `data-cta="..."` (botões/links importantes).
  - `outbound_link_click`: links externos detectados via `href` (inclui redes sociais e WhatsApp).
  - `form_submit_success` / `form_submit_error`: formulário de contato.
  - `web_vital`: valores de LCP, CLS e INP são logados no console e podem ser enviados ao GA4 futuramente.
- `usePageView` (em `src/hooks/usePageView.js`) dispara `page_view` a cada troca de rota, garantindo que o `dataLayer` receba o caminho atualizado.

## Próximos passos sugeridos

1. Atualizar os valores do `.env` com o domínio real e IDs do GA4/GTM.
2. Executar `npm run generate:sitemap` sempre que novas rotas forem adicionadas.
3. Usar `npm run analyze` durante auditorias para revisar o tamanho dos chunks.
4. Conferir o relatório em `docs/seo-performance-report.md` após novos deployments.

Para detalhes da auditoria SEO / performance e checklist pós-deploy, consulte `docs/seo-performance-report.md`.
