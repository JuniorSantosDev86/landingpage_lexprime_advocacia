const testimonials = [
  {
    name: "Patrícia Leme",
    role: "CEO · Grupo Leme",
    quote:
      "A LexPrime transformou nossa gestão de riscos. Passamos a decidir com base em dados e cenários jurídicos muito claros.",
    rating: 5,
    timeAgo: "3 meses atrás",
  },
  {
    name: "Felipe Andrade",
    role: "Diretor Financeiro · InovaTech",
    quote:
      "Equipe extremamente técnica e disponível. Cada litígio virou oportunidade para revisar processos internos.",
    rating: 5,
    timeAgo: "5 meses atrás",
  },
  {
    name: "Camila Moreira",
    role: "Head Jurídico · Fênix Saúde",
    quote:
      "Encontramos um time que fala a linguagem do negócio e cria estratégias rápidas para momentos críticos.",
    rating: 5,
    timeAgo: "7 meses atrás",
  },
];

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-1" aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} className="text-gold">
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-[#03050a] py-20 text-ivory" id="depoimentos">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.5em] text-gold">Direitos que garantimos</p>
          <h2 className="font-display text-3xl leading-tight">Depoimentos que sustentam nossa reputação</h2>
          <p className="text-sm text-ivory/70">
            Histórias reais de empresas que confiaram na LexPrime para conduzir disputas complexas, estruturar contratos estratégicos e proteger operações essenciais.
          </p>
          <a href="#contato" className="inline-flex items-center gap-2 text-sm font-semibold text-gold">
            Fale com nossa equipe <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="grid gap-6">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between text-sm text-ivory/60">
                <Stars count={testimonial.rating} />
                <span>{testimonial.timeAgo}</span>
              </div>
              <p className="mt-4 text-lg text-ivory/90">“{testimonial.quote}”</p>
              <footer className="mt-4 text-sm">
                <p className="font-semibold text-ivory">{testimonial.name}</p>
                <p className="text-ivory/60">{testimonial.role}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
