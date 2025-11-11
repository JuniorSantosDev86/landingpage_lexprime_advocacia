import { useState } from "react";
import { ClockIcon, EmailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { trackEventService as trackEvent } from "../lib/analyticsService";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    if (!form.name || !form.email || !form.message) {
      trackEvent("form_submit_error", {
        form: "contact_form",
        reason: "validation",
      });
      setStatus({
        type: "error",
        message: "Por favor, preencha nome, e-mail e mensagem.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        import.meta.env.VITE_CONTACT_API_URL || "/api/contact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (response.ok && data?.success) {
        trackEvent("form_submit_success", { form: "contact_form" });
        setStatus({
          type: "success",
          message: "Mensagem enviada com sucesso. Entraremos em contato.",
        });
        setForm(initialForm);
      } else {
        throw new Error("Não foi possível enviar. Tente novamente.");
      }
      } catch (error) {
        trackEvent("form_submit_error", {
          form: "contact_form",
          reason: error.message,
        });
        setStatus({
          type: "error",
          message: error.message,
        });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contato" className="py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gold">
            Contato
          </p>
          <h2 className="mt-2 font-display text-3xl text-ivory">
            Vamos proteger o seu negócio
          </h2>
          <p className="mt-4 text-muted">
            Envie seu contexto jurídico e retornaremos com uma análise inicial e
            os próximos passos recomendados para a sua empresa.
          </p>
          <form
            className="mt-8 space-y-4"
            onSubmit={handleSubmit}
            aria-describedby="contact-status"
          >
            <div>
              <label htmlFor="name" className="mb-1 block text-sm text-ivory">
                Nome completo*
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-gold/20 bg-base/60 px-4 py-3 text-ivory focus:border-gold focus:outline-none"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-1 block text-sm text-ivory">
                  E-mail corporativo*
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gold/20 bg-base/60 px-4 py-3 text-ivory focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm text-ivory">
                  Telefone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gold/20 bg-base/60 px-4 py-3 text-ivory focus:border-gold focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="service"
                className="mb-1 block text-sm text-ivory"
              >
                Interesse
              </label>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full rounded-lg border border-gold/20 bg-base/60 px-4 py-3 text-ivory focus:border-gold focus:outline-none"
              >
                <option value="">Selecione</option>
                <option value="empresarial">Direito Empresarial</option>
                <option value="tributario">Direito Tributário</option>
                <option value="trabalhista">Direito Trabalhista</option>
                <option value="contratos">Contratos & Due Diligence</option>
                <option value="recuperacao">
                  Recuperação Judicial & Reestruturação
                </option>
              </select>
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm text-ivory"
              >
                Como podemos ajudar?*
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-lg border border-gold/20 bg-base/60 px-4 py-3 text-ivory focus:border-gold focus:outline-none"
              />
            </div>
            <button
              type="submit"
            className="w-full rounded-full border border-gold px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold/20 disabled:opacity-50"
            disabled={isSubmitting}
            data-cta="contact-submit"
          >
              {isSubmitting ? "Enviando..." : "Enviar mensagem"}
            </button>
            <p
              id="contact-status"
              role="status"
              className={`text-sm ${
                status.type === "success" ? "text-gold" : "text-red-400"
              }`}
            >
              {status.message}
            </p>
          </form>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-gold/10 bg-surface/70 p-6">
            <h3 className="font-display text-2xl text-ivory">
              Av. Paulista, 1765 · 6º andar · São Paulo/SP
            </h3>
            <p className="mt-2 text-sm text-muted">
              Endereço fictício para referência. Atualize quando tiver o endereço
              oficial.
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-ivory">
                <MapPinIcon className="h-5 w-5" />
                <span>Atendimento presencial com hora marcada.</span>
              </div>
              <div className="flex items-center gap-3 text-ivory">
                <PhoneIcon className="h-5 w-5" />
                <a className="text-gold" href="tel:+551132898956">
                  (11) 3289-8956
                </a>
              </div>
              <div className="flex items-center gap-3 text-ivory">
                <EmailIcon className="h-5 w-5" />
                <a className="text-gold" href="mailto:contato@lexprime.com.br">
                  contato@lexprime.com.br
                </a>
              </div>
              <div className="flex items-center gap-3 text-ivory">
                <ClockIcon className="h-5 w-5" />
                <span>Segunda a sexta, 9h às 19h.</span>
              </div>
            </dl>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gold/10">
            <iframe
              title="Mapa do escritório"
              src={
                import.meta.env.VITE_MAP_EMBED_URL ||
                "https://www.google.com/maps?q=Av.+Paulista,+1765,+6%C2%BA+andar,+S%C3%A3o+Paulo+-+SP&output=embed"
              }
              width="100%"
              height="350"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
