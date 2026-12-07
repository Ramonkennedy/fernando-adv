import { WhatsAppButton } from "../molecules/whatsapp-button";
export function ContactSection() {
  return (
    <section className="final-cta">
      <div className="page-container final-inner">
        <div>
          <span className="eyebrow">Vamos conversar</span>
          <h2>
            Precisa de orientação
            <br />
            sobre sua situação?
          </h2>
          <p>Estamos à disposição para informar sobre o atendimento e os próximos passos.</p>
        </div>
        <WhatsAppButton>Falar com o escritório</WhatsAppButton>
      </div>
    </section>
  );
}
