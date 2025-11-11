import { useEffect, useRef } from "react";
import servicesBg from "../assets/image_services.jpg";
import { WAVE_COLORS } from "../constants/waveColors";

const services = [
  {
    title: "Direito Empresarial",
    items: [
      "Auditoria jurídica",
      "Cobrança judicial",
      "Contencioso especializado",
      "Recuperação de empresas",
      "Relações governamentais",
    ],
  },
  {
    title: "Direito Condominial",
    items: [
      "Assessoria de síndicos",
      "Assembleia de condôminos",
      "Regimentos internos",
      "Solução de conflitos",
      "Regularização de condomínios",
    ],
  },
  {
    title: "Direito Tributário",
    items: [
      "Consultoria tributária",
      "Defesa em autuações fiscais",
      "Execuções fiscais",
      "Planejamento tributário",
      "Recuperação de créditos",
    ],
  },
  {
    title: "Direito Imobiliário",
    items: [
      "Atraso na entrega do imóvel",
      "Vícios de construção",
      "Leilão de imóveis",
      "Defesa em leilões",
      "Regularização imobiliária",
    ],
  },
  {
    title: "Direito Bancário",
    items: [
      "Negociação de dívidas",
      "Empresas endividadas",
      "Busca e apreensão de veículos",
      "Revisão de financiamentos",
      "Juros abusivos",
    ],
  },
  {
    title: "Direito do Consumidor",
    items: [
      "Ações indenizatórias",
      "Negativação indevida",
      "Venda casada",
      "Relações de consumo",
      "Pessoas endividadas",
    ],
  },
  {
    title: "Direito do Trabalho",
    items: [
      "Acidentes de trabalho",
      "Redução de passivo",
      "Defesa em ações trabalhistas",
      "Pejotização",
      "Consultoria trabalhista",
    ],
  },
  {
    title: "Direito Securitário",
    items: [
      "Seguro obrigatório DPVAT",
      "Seguro de automóveis",
      "Seguro de transportes",
      "Seguro habitacional",
      "Regulação de sinistros",
    ],
  },
  {
    title: "Direito de Família",
    items: [
      "Sentenças estrangeiras",
      "Dissolução de união estável",
      "Inventários",
      "Pensão alimentícia",
      "Divórcio assistido",
    ],
  },
  {
    title: "Direito Previdenciário",
    items: [
      "Aposentadoria INSS",
      "Auxílio-doença",
      "BPC/LOAS",
      "Pensão por morte",
      "Aposentadoria judicial",
    ],
  },
  {
    title: "Direito à Saúde",
    items: [
      "Planos de saúde",
      "Autorização de cirurgias",
      "Home care",
      "Fornecimento de medicamentos",
      "Ressarcimento de valores pagos",
    ],
  },
  {
    title: "Direito Digital",
    items: [
      "Assessoria a startups",
      "Capital estrangeiro",
      "Dropshipping e e-commerce",
      "Segurança da informação",
      "Assessoria para family office",
    ],
  },
];

export function Services() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("service-card-visible");
          } else {
            entry.target.classList.remove("service-card-visible");
          }
        });
      },
      { threshold: 0.35 }
    );

    const elements = cardsRef.current.slice();
    elements.forEach((el) => el && observer.observe(el));

    return () => {
      elements.forEach((el) => el && observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="areas"
      className="py-16"
      style={{ backgroundColor: WAVE_COLORS[2] }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-4">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">
            Expertise
          </p>
          <h2 className="font-display text-3xl text-ivory">
            Áreas de atuação
          </h2>
          <p className="text-muted max-w-3xl">
            Soluções completas para empresas em todos os ciclos: da expansão ao
            reposicionamento. Cada frente é liderada por sócios com experiência
            comprovada em operações complexas.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="service-card relative flex min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-gold/10 bg-base/90 p-6 shadow-glow transition hover:border-gold/40"
            >
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage: `url(${servicesBg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                aria-hidden="true"
              />
              <div className="relative flex h-full flex-col gap-4">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl text-ivory">
                      {service.title}
                    </h3>
                    {service.badge && (
                      <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                        {service.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.4em] text-ivory/60">
                    Equipe especializada em
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-ivory/85">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1 h-2 w-2 rounded-full bg-gold/80"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
