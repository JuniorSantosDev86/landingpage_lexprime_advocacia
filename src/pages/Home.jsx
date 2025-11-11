import { ContactForm } from "../components/ContactForm";
import { EngagementSteps } from "../components/EngagementSteps";
import { Faq } from "../components/Faq";
import { faqList } from "../data/faqs";
import { Hero } from "../components/Hero";
import { Process } from "../components/Process";
import { Seo } from "../components/Seo";
import { Services } from "../components/Services";
import { Team } from "../components/Team";
import { Testimonials } from "../components/Testimonials";
import { WaveDivider } from "../components/WaveDivider";

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqList.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function Home() {
  return (
    <>
      <Seo
        title="LexPrime Advocacia, Advocacia Full Service"
        description="Experiência, estratégia e resultados em Direito Empresarial, Tributário, Trabalhista e Contencioso Estratégico."
        structuredData={[faqStructuredData]}
      />
      <main className="pt-16" id="main-content">
        <Hero />
        <WaveDivider className="-mt-24 md:-mt-32" />
        <Services />
        <EngagementSteps />
        <Process />
        <Team />
        <Testimonials />
        <Faq />
        <ContactForm />
      </main>
    </>
  );
}

export default Home;
