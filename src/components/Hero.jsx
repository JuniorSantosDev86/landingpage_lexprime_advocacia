import videoHero from "../assets/video-hero.mp4";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-base"
    >
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      >
        <source src={videoHero} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-6 px-6 py-24 text-left">
        <p className="text-sm uppercase tracking-[0.3em] text-gold">
          Advocacia full service
        </p>
        <h1 className="font-display text-4xl text-ivory sm:text-5xl lg:text-6xl">
          Experiência, estratégia e resultados, defesa jurídica que protege o
          seu negócio.
        </h1>
        <p className="max-w-2xl text-lg text-muted">
          Atuação nacional em Direito Empresarial, Tributário, Trabalhista e
          Contencioso Estratégico, com equipes dedicadas para cada frente
          crítica.
        </p>
        <div className="flex flex-wrap gap-4" role="group" aria-label="Chamadas para ação">
          <a
            href="#contato"
            className="rounded-full border border-gold px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold/20"
            aria-label="Agendar uma consulta através do formulário"
            data-cta="hero-contact"
          >
            Fale conosco
          </a>
          <a
            href="https://wa.me/551132898956?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20consulta"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-transparent bg-gold/20 px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-gold/40"
            aria-label="Iniciar conversa no WhatsApp em nova aba"
            data-cta="hero-whatsapp"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 2a9.91 9.91 0 0 0-8.46 14.95L2 22l5.2-1.51A9.92 9.92 0 1 0 12 2Z"
                stroke="currentColor"
                strokeWidth="1.2"
                fill="none"
              />
              <path
                d="M9.5 8.5c0 4 5 7 5 7 .5.25 1.5.5 2-.5s.5-1.5 0-1.75a4 4 0 0 0-1.5-.75c-.5 0-.75.75-1 .75s-1.5-.75-2.25-1.5S11 9.5 11 9.25s.75-.5.75-1a4 4 0 0 0-.75-1.5c-.5-.5-1-.5-1.5 0s-.5 1.75-.5 1.75Z"
                fill="currentColor"
              />
            </svg>
            Fale no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
