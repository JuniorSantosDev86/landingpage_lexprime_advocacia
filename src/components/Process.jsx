import cultureImage from "../assets/us_section.jpg";

const highlights = [
  {
    label: "+20",
    detail: "anos",
    description: "de atuação desenhando estratégias jurídicas para empresas de todos os portes.",
  },
  {
    label: "+40",
    detail: "áreas",
    description: "de prática cobrindo demandas consultivas e contenciosas com profundidade.",
  },
];

const categories = [
  {
    title: "Práticas",
    items: [
      "Ambiental",
      "Bancário & Financeiro",
      "Contratos Comerciais",
      "Direito do Consumidor & Product Liability",
      "Direito Digital & Privacidade",
      "ESG & Governança",
      "Penal Empresarial",
      "Proteção de Dados",
      "Reestruturação & Insolvência",
      "Tributário & Aduaneiro",
      "Venture Capital & Startups",
    ],
  },
  {
    title: "Indústrias",
    items: [
      "Agro & Alimentos",
      "Arte & Cultura",
      "Energia & Infraestrutura",
      "Life Sciences & Healthcare",
      "Mercado Imobiliário",
      "Mídia & Entretenimento",
      "Mineração & Metais",
      "Mobilidade & Logística",
      "Oil, Gas & Petroquímico",
      "Tecnologia & Telecom",
    ],
  },
];

export function Process() {
  return (
    <section id="processo" className="py-16">
      <div className="mx-auto max-w-6xl px-6 space-y-12">
        <div className="grid gap-0 overflow-hidden rounded-[30px] border border-gold/15 bg-[#050505] text-ivory shadow-[0_25px_80px_rgba(0,0,0,0.45)] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-8 p-8 md:p-12">
            <header>
              <p className="text-xs uppercase tracking-[0.6em] text-gold">
                Conheça o escritório
              </p>
              <h2 className="font-display text-4xl leading-tight">
                Soluções sob medida para empresas em expansão.
              </h2>
            </header>
            <p className="max-w-2xl text-base text-ivory/80">
              Somos um escritório boutique que alia visão de negócios a execução jurídica
              rigorosa. Conectamos práticas multidisciplinares para entregar respostas
              rápidas e alinhadas aos objetivos estratégicos de cada cliente.
            </p>
            <dl className="grid gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.detail}>
                  <dt className="text-4xl font-display text-gold">{item.label}</dt>
                  <dd className="text-xs uppercase tracking-[0.5em] text-ivory">
                    {item.detail}
                  </dd>
                  <p className="mt-2 text-xs text-ivory/70">{item.description}</p>
                </div>
              ))}
            </dl>
          <a
            href="#contato"
            className="inline-flex items-center gap-3 text-sm font-semibold text-gold"
            data-cta="process-contact"
          >
            Saiba mais sobre nosso escritório
            <span aria-hidden="true">→</span>
          </a>
          </div>
          <div className="relative min-h-[380px] overflow-hidden">
            <img
              src={cultureImage}
              alt="Equipe comemorando em evento corporativo"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              style={{
                clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0 100%)",
                objectPosition: "center top",
                transform: "scale(0.9)",
                transformOrigin: "center",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0 100%)",
                background: "linear-gradient(110deg, rgba(249,154,48,0.85) 0%, rgba(240,110,19,0.75) 60%, rgba(0,0,0,0.35) 100%)",
                mixBlendMode: "multiply",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0 100%)",
                backgroundImage:
                  "linear-gradient(150deg, rgba(255,255,255,0.15) 0, rgba(255,255,255,0.04) 35%, transparent 35%), linear-gradient(170deg, rgba(255,255,255,0.15) 0, transparent 60%)",
                mixBlendMode: "screen",
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <div className="mb-6 space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-gold">
              Expertise em prol do seu negócio
            </p>
            <h3 className="font-display text-3xl text-ivory">
              Amplo leque de serviços
            </h3>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((category) => (
              <article key={category.title}>
                <h4 className="text-lg font-semibold text-gold">{category.title}</h4>
                <ul className="mt-4 space-y-2 text-sm text-ivory/80">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-gold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
