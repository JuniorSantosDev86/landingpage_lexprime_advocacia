import { faqList } from "../data/faqs";

export function Faq() {
  return (
    <section id="faq" className="bg-base py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">FAQ</p>
          <h2 className="mt-2 font-display text-3xl text-ivory">
            Perguntas frequentes
          </h2>
        </div>
        <div className="space-y-4">
          {faqList.map((faq) => (
            <details
              key={faq.question}
              className="rounded-2xl border border-gold/10 bg-surface/70 p-6"
            >
              <summary className="cursor-pointer text-lg font-semibold text-ivory">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
