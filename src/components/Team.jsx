import helenaImg from "../assets/team-helena.jpg";
import rafaelImg from "../assets/team-rafael.jpg";
import marinaImg from "../assets/team-marina.jpg";
import helenaVideo from "../assets/dra_helena.mp4";
import rafaelVideo from "../assets/dr_rafael.mp4";
import marinaVideo from "../assets/dra_marina.mp4";

const teamMembers = [
  {
    name: "Dra. Helena Moura",
    role: "Sócia-fundadora",
    bio: "Pós-graduada em Direito Empresarial. 15 anos conduzindo operações complexas de M&A e litígios societários.",
    image: helenaImg,
    video: helenaVideo,
  },
  {
    name: "Dr. Rafael Costa",
    role: "Estrategista Tributário",
    bio: "Especialista em planejamento tributário, reorganizações societárias e consultoria para grupos nacionais.",
    image: rafaelImg,
    video: rafaelVideo,
  },
  {
    name: "Dra. Marina Albuquerque",
    role: "Contencioso e Trabalhista",
    bio: "Atuação em defesa de empresas e negociação de acordos. Foco em prevenção e compliance para RH.",
    image: marinaImg,
    video: marinaVideo,
  },
];

export function Team() {
  return (
    <section id="equipe" className="bg-surface/70 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-3">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Equipe</p>
          <h2 className="font-display text-3xl text-ivory">
            Liderança de especialistas
          </h2>
          <p className="text-muted max-w-3xl">
            Nossos sócios lideram frentes complementares, unindo visão estratégica,
            atuação contenciosa e negociação com os principais players do mercado.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="rounded-2xl border border-gold/10 bg-base/80 p-6 transition hover:-translate-y-1 hover:border-gold/40"
            >
              {member.video ? (
                <video
                  className="mb-4 h-48 w-full rounded-xl object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={member.image}
                  aria-label={`Vídeo de apresentação de ${member.name}`}
                >
                  <source src={member.video} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={member.image}
                  loading="lazy"
                  decoding="async"
                  alt={`Retrato profissional de ${member.name}`}
                  className="mb-4 h-48 w-full rounded-xl object-cover"
                />
              )}
              <h3 className="font-display text-2xl text-gold">{member.name}</h3>
              <p className="text-sm uppercase tracking-wide text-muted">
                {member.role}
              </p>
              <p className="mt-3 text-sm text-muted">{member.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
