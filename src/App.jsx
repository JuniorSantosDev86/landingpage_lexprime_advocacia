import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { usePageView } from "./hooks/usePageView";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));

export function App() {
  usePageView();

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = "/about";
    link.as = "document";
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="skip-link"
      >
        Ir para o conteúdo principal
      </a>
      <div className="bg-base text-ivory">
        <Navbar />
        <Suspense
          fallback={
            <div
              className="mx-auto max-w-6xl px-6 py-16 text-center text-sm text-muted"
              role="status"
              aria-live="polite"
            >
              Carregando conteúdo...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Suspense>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
