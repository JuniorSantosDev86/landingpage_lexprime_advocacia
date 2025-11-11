import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.svg";

const navLinks = [
  { label: "Início", href: "#topo" },
  { label: "Serviços", href: "#areas" },
  { label: "Soluções sob medida", href: "#processo" },
  { label: "Equipe", href: "#equipe" },
  { label: "FAQ", href: "#faq" },
];

const leftLinks = navLinks.slice(0, 3);
const rightLinks = navLinks.slice(3);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("topo");
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const observerOptions = useMemo(
    () => ({
      root: null,
      rootMargin: "0px",
      threshold: 0.25,
    }),
    []
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navLinks.forEach(({ href }) => {
      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname, observerOptions]);

  const closeMenu = () => setIsOpen(false);

  const glassClasses = [
    "px-6 transition-all duration-500 transform-gpu backdrop-blur-2xl",
    isScrolled
      ? "h-14 rounded-full border border-gold/20 bg-base/70 shadow-[0_25px_80px_rgba(0,0,0,0.6)] ring-1 ring-white/5 scale-[0.98]"
      : "h-16 rounded-2xl border border-transparent bg-base/30 shadow-none",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-4 transition-all duration-500 ${
        isScrolled ? "py-2" : "py-4"
      }`}
      role="banner"
    >
      <div className="w-full max-w-6xl">
        <div
          className={`${glassClasses} flex items-center justify-between gap-3 md:gap-6`}
        >
          <nav
            aria-label="Navegação principal esquerda"
            className="hidden md:flex flex-1 items-center justify-end gap-6 pr-6"
          >
            {leftLinks.map(({ label, href }) => {
              const id = href.replace("#", "");
              const isActive = activeSection === id && location.pathname === "/";
              const targetHref = location.pathname === "/" ? href : `/${href}`;
              return (
                <a
                  key={href}
                  href={targetHref}
                  className={`text-sm transition-colors ${
                    isActive ? "text-gold" : "text-muted hover:text-ivory"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>
          <Link
            to="/"
            className="flex flex-shrink-0 items-center justify-center"
            aria-label="Ir para a página inicial LexPrime Advocacia"
            onClick={closeMenu}
          >
            <img src={logo} alt="LexPrime Advocacia" className="h-9 w-auto" />
          </Link>
          <div className="hidden md:flex flex-1 items-center justify-start gap-6 pl-6">
            <nav
              aria-label="Navegação principal direita"
              className="flex items-center gap-6"
            >
              {rightLinks.map(({ label, href }) => {
                const id = href.replace("#", "");
                const isActive =
                  activeSection === id && location.pathname === "/";
                const targetHref =
                  location.pathname === "/" ? href : `/${href}`;
                return (
                  <a
                    key={href}
                    href={targetHref}
                    className={`text-sm transition-colors ${
                      isActive ? "text-gold" : "text-muted hover:text-ivory"
                    }`}
                  >
                    {label}
                  </a>
                );
              })}
              <Link
                to="/about"
                className={`text-sm transition-colors ${
                  location.pathname === "/about"
                    ? "text-gold"
                    : "text-muted hover:text-ivory"
                }`}
              >
                Sobre nós
              </Link>
            </nav>
            <a
              href="#contato"
              className="rounded-full border border-gold px-4 py-2 text-sm font-medium text-gold transition hover:bg-gold/20"
              aria-label="Abrir seção de contato"
              data-cta="nav-contact"
            >
              Fale conosco
            </a>
          </div>
          <button
            className="md:hidden text-ivory"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Alternar menu de navegação"
            aria-expanded={isOpen}
          >
            <span className="sr-only">Menu</span>
            ☰
          </button>
        </div>
        {isOpen && (
          <div className="md:hidden mt-3 rounded-2xl border border-gold/10 bg-base/90 px-6 pb-4 backdrop-blur-xl">
            <nav className="flex flex-col gap-3 py-4" aria-label="Menu móvel">
              {navLinks.map(({ label, href }) => {
                const targetHref = location.pathname === "/" ? href : `/${href}`;
                return (
                  <a
                    key={href}
                    href={targetHref}
                    className="text-sm text-muted hover:text-gold"
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                );
              })}
              <Link
                to="/about"
                className="text-sm text-muted hover:text-gold"
                onClick={closeMenu}
              >
                Sobre nós
              </Link>
              <a
                href="#contato"
                className="rounded-full border border-gold px-4 py-2 text-sm font-medium text-gold text-center transition hover:bg-gold/20"
                onClick={closeMenu}
                data-cta="nav-contact"
              >
                Fale conosco
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
