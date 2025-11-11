export function FloatingWhatsApp() {
  const whatsappNumber =
    import.meta.env.VITE_WHATSAPP_NUMBER || "551132898956";
  const encodedMessage = encodeURIComponent(
    "Olá, quero agendar uma consulta"
  );

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodedMessage}`}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-pulse fixed bottom-16 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-base text-gold shadow-glow transition hover:-translate-y-1 hover:bg-gold/20"
      aria-label="Abrir conversa no WhatsApp em nova aba"
      data-cta="floating-whatsapp"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 2a9.91 9.91 0 0 0-8.46 14.95L2 22l5.2-1.51A9.92 9.92 0 1 0 12 2Z"
          stroke="#b8892f"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M9.5 8.5c0 4 5 7 5 7 .5.25 1.5.5 2-.5s.5-1.5 0-1.75a4 4 0 0 0-1.5-.75c-.5 0-.75.75-1 .75s-1.5-.75-2.25-1.5S11 9.5 11 9.25s.75-.5.75-1a4 4 0 0 0-.75-1.5c-.5-.5-1-.5-1.5 0s-.5 1.75-.5 1.75Z"
          fill="#b8892f"
        />
      </svg>
    </a>
  );
}
