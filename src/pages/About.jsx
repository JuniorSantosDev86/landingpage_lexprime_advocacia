import { Seo } from "../components/Seo";

const highlights = [
  {
    title: "Cobertura nacional",
    description:
      "Times integrados em São Paulo, Curitiba e Brasília para contencioso estratégico e consultivo.",
  },
  {
    title: "Metodologia proprietária",
    description:
      "Dashboards de acompanhamento, rotinas de alinhamento e indicadores compartilhados com o cliente.",
  },
  {
    title: "Compromisso ESG",
    description:
      "Projetos pro bono anuais e governança interna aderente às melhores práticas de diversidade.",
  },
];

const stats = [
  { label: "empresas assessoradas", value: "+180" },
  { label: "projetos em execução", value: "36" },
  { label: "NPS jurídico médio", value: "92" },
];

const pillars = [
  {
    title: "Visão integrada",
    description:
      "Squads multidisciplinares unem societário, tributário e trabalhista para decisões rápidas e assertivas.",
  },
  {
    title: "Dados e previsibilidade",
    description:
      "Contratos com SLA, dashboards em tempo real e previsão de risco por algoritmo proprietário.",
  },
  {
    title: "Relações de longo prazo",
    description:
      "Client service dedicado acompanha operações e antecipa riscos regulatórios em cada ciclo.",
  },
];

const programs = [
  {
    title: "LexPrime Horizon",
    description:
      "Laboratório jurídico para scale-ups com mentorias mensais, revisão de contratos e due diligence relâmpago.",
  },
  {
    title: "Governança ESG+",
    description:
      "Framework proprietário que estrutura políticas internas, compliance e relatórios de impacto socioambiental.",
  },
  {
    title: "Board Shield",
    description:
      "Programa contínuo de defesa para conselhos com treinamentos, pareceres preventivos e simulações de crise.",
  },
];

const timeline = [
  {
    year: "2020",
    text: "Criação da unidade de contencioso estratégico com célula analítica dedicada.",
  },
  {
    year: "2022",
    text: "Expansão para Norte e Nordeste com parceiros certificados e presença regional.",
  },
  {
    year: "2023",
    text: "Implementação do programa Board Shield para conselhos de capital aberto.",
  },
  {
    year: "2024",
    text: "Lançamento do programa de governança tributária contínua para grupos multinacionais.",
  },
];

export function About() {
  return (
    <>
      <Seo
        title="Sobre a LexPrime Advocacia"
        description="Conheça o escritório full service que alia estratégia jurídica, tecnologia e equipe sênior dedicada."
      />
      <main className="pt-20 bg-base" id="main-content">
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(241,196,110,0.15),_transparent_60%)] blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-stretch">
            <div className="flex-1 space-y-5">
              <p className="text-sm uppercase tracking-[0.3em] text-gold">
                Sobre nós
              </p>
              <h1 className="font-display text-4xl text-ivory sm:text-5xl">
                Estratégia jurídica orientada a negócios
              </h1>
              <p className="text-muted text-lg">
                Nascemos como boutique empresarial e evoluímos para um modelo full
                service que combina tecnologia, governança e equipes sêniores para
                proteger resultados de empresas em expansão ou em momentos críticos.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-gold/20 bg-white/5 px-5 py-4 text-center shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur"
                  >
                    <p className="font-display text-3xl text-gold">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-ivory/70">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <div className="rounded-3xl border border-gold/20 bg-base/70 p-6 shadow-[0_40px_80px_rgba(0,0,0,0.45)] transition duration-500 hover:-translate-y-1">
                <p className="text-sm text-gold uppercase tracking-[0.4em]">
                  Manifesto
                </p>
                <p className="mt-4 text-lg text-ivory">
                  “Unimos advocacia estratégica, ciência de dados e diálogo próximo
                  aos conselhos para destravar decisões com segurança e velocidade.”
                </p>
                <p className="mt-6 text-sm text-muted">
                  Helena Moura · Managing Partner
                </p>
              </div>
              <div className="mt-4 rounded-3xl border border-gold/10 bg-white/5 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.4)]">
                <p className="text-sm uppercase tracking-[0.4em] text-gold">
                  Como atuamos
                </p>
                <p className="mt-3 text-sm text-muted">
                  Roadmaps trimestrais, squads dedicados e reuniões executivas
                  bimestrais para traduzir o jurídico em decisões de negócio.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface/60 py-12">
          <div className="mx-auto grid max-w-5xl gap-6 px-6 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-gold/10 bg-base/80 p-6 transition duration-500 hover:-translate-y-1 hover:border-gold/40"
              >
                <h3 className="font-display text-2xl text-gold">{item.title}</h3>
                <p className="mt-3 text-sm text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl text-ivory">
            Nossa história recente
          </h2>
          <ul className="mt-10 space-y-8 border-l border-gold/30 pl-6">
            {timeline.map((item) => (
              <li key={item.year} className="relative">
                <span
                  className="absolute -left-[35px] mt-1 h-4 w-4 rounded-full border border-gold/60 bg-base"
                  aria-hidden="true"
                />
                <p className="text-sm uppercase tracking-[0.4em] text-gold">
                  {item.year}
                </p>
                <p className="text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-base/70 py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm uppercase tracking-[0.4em] text-gold">
                Valores
              </p>
              <h3 className="mt-3 font-display text-3xl text-ivory">
                O que guia nossas decisões
              </h3>
              <p className="mt-3 text-muted">
                Cada movimento é sustentado pelo equilíbrio entre técnica, inovação
                e impacto humano.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur transition duration-500 hover:-translate-y-1 hover:border-gold/40"
                >
                  <span
                    className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-70"
                    aria-hidden="true"
                    style={{
                      background:
                        "radial-gradient(circle at top left, rgba(197,155,70,0.35), transparent 55%)",
                    }}
                  />
                  <div className="relative space-y-3">
                    <h4 className="font-display text-2xl text-gold">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-muted">{pillar.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface/80 py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-gold">
                  Programas proprietários
                </p>
                <h3 className="font-display text-3xl text-ivory">
                  Soluções desenhadas para cada estágio
                </h3>
                <p className="text-muted mt-3 max-w-2xl">
                  Da startup à companhia listada, criamos rituais e playbooks
                  exclusivos para operacionalizar decisões jurídicas.
                </p>
              </div>
              <span className="rounded-full border border-gold/30 px-4 py-2 text-xs uppercase tracking-[0.4em] text-gold">
                Experiência imersiva
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {programs.map((program) => (
                <article
                  key={program.title}
                  className="rounded-2xl border border-gold/10 bg-base/70 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.45)] transition hover:-translate-y-1 hover:border-gold/40"
                >
                  <h4 className="font-display text-2xl text-gold">
                    {program.title}
                  </h4>
                  <p className="mt-3 text-sm text-muted">{program.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default About;
