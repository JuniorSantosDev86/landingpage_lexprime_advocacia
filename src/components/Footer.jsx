import { Link } from "react-router-dom";
import { useAnalyticsConsent } from "../lib/analytics";
import logo from "../assets/logo.svg";

const currentYear = new Date().getFullYear();

const quickLinks = [
  { label: "Início", href: "#topo" },
  { label: "Serviços", href: "#areas" },
  { label: "Equipe", href: "#equipe" },
  { label: "Contato", href: "#contato" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/lexprime" },
  { label: "LinkedIn", href: "https://linkedin.com/company/lexprime" },
  { label: "YouTube", href: "https://youtube.com/@lexprime" },
];

export function Footer() {
  const { consent, toggleConsent } = useAnalyticsConsent();
  return (
    <footer className="relative overflow-hidden bg-[#04060a] text-ivory">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(241,196,110,0.12),_transparent_55%)] opacity-80" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-4 max-w-sm">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="LexPrime Advocacia" className="h-10 w-auto" />
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-ivory/60">
                Estratégia jurídica avançada
              </p>
            </div>
          </Link>
          <p className="text-sm text-ivory/70">
            Escritório full service especializado em proteger empresas em momentos decisivos, da expansão ao gerenciamento de crises.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-ivory/60">
            <span>(11) 3289-8956</span>
            <span>contato@lexprime.com.br</span>
            <span>Av. Paulista, 1765 · 6º andar · São Paulo/SP</span>
          </div>
        </div>
        <div className="grid w-full gap-8 text-sm text-ivory/70 sm:grid-cols-1 lg:w-auto">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold">Navegação</p>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-gold">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/about" className="transition hover:text-gold">
                  Sobre nós
                </Link>
              </li>
            </ul>
          </div>
        </div>
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-gold">Redes sociais</p>
            <div className="flex flex-col gap-2 text-sm text-ivory/70">
              {socials.map((social) => (
                <a key={social.label} href={social.href} className="transition hover:text-gold">
                  {social.label}
                </a>
              ))}
            </div>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-full border border-gold px-5 py-2 text-sm font-semibold text-gold transition hover:bg-gold/30"
              data-cta="footer-contact"
            >
              Fale com a LexPrime
            </a>
            <div className="text-[0.65rem] text-ivory/60">
              <p>
                Analytics:{" "}
                <span className="font-semibold text-gold">
                  {consent === "granted" ? "ativo" : "bloqueado"}
                </span>
              </p>
              <button
                type="button"
                className="mt-1 text-[0.65rem] text-gold underline-offset-2 hover:underline"
                onClick={toggleConsent}
                aria-pressed={consent === "granted"}
              >
                {consent === "granted" ? "Revogar análise" : "Autorizar análise"}
              </button>
            </div>
          </div>
      </div>
      <div className="relative border-t border-white/10 px-6 py-6 text-xs text-ivory/60">
        <div className="flex flex-col items-start gap-2 text-left sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem]">
            Orgulhosamente criado e desenvolvido por JrSan Creative Development{" "}
            <span
              className="ml-1 inline-block text-lg text-gold animate-pulse"
              aria-hidden="true"
            >
              ♥
            </span>
          </p>
          <p>© {currentYear} LexPrime Advocacia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
