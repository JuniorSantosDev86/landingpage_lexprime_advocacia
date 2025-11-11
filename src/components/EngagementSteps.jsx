const steps = [
  {
    number: "01",
    title: "Avaliação Inicial",
    highlight: "Entre em contato conosco",
    description:
      "para uma consulta inicial. Durante essa conversa, detalhamos o contexto e o que mais preocupa o seu negócio.",
  },
  {
    number: "02",
    title: "Análise e Orientação",
    highlight: "Realizamos uma análise detalhada",
    description:
      "do seu caso para explicar caminhos possíveis e apontar as estratégias jurídicas com melhor custo-benefício.",
  },
  {
    number: "03",
    title: "Contrato de Serviços",
    highlight: "Com os termos aprovados",
    description:
      "formalizamos o escopo, honorários e indicadores de acompanhamento para começar com clareza e transparência.",
  },
  {
    number: "04",
    title: "Início dos Trabalhos",
    highlight: "Nossa equipe entra em ação",
    description:
      "para executar o plano definido, mantendo você informado em cada etapa crítica até a entrega dos resultados.",
  },
];

function StepArrow() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
      <span aria-hidden="true">›</span>
    </span>
  );
}

export function EngagementSteps() {
  return (
    <section className="bg-[#050505] py-20 text-ivory">
      <div className="mx-auto max-w-6xl px-6 space-y-12">
        <header className="text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.5em] text-gold">
            Contratação do escritório
          </p>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            Saiba como contratar nosso <span className="text-gold">escritório</span>
          </h2>
          <p className="text-sm text-ivory/70 sm:text-base">
            Um percurso claro e guiado para você entender cada etapa antes de firmar parceria conosco.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="engagement-card group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-md transition-transform duration-500"
              style={{ "--card-index": index }}
            >
              <span className="engagement-card__pulse" aria-hidden="true" />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center gap-4 text-gold">
                  <span className="font-display text-3xl">{step.number}</span>
                  <StepArrow />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-ivory">{step.title}</h3>
                  <p className="text-sm font-semibold text-ivory/90">
                    {step.highlight}
                  </p>
                  <p className="text-sm text-ivory/70">{step.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
