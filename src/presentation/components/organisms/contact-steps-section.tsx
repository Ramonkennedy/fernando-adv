export function ContactStepsSection() {
  return (
    <section id="contato" className="section">
      <div className="page-container">
        <div className="center-heading">
          <span className="eyebrow">O primeiro contato</span>
          <h2>Uma conversa é o ponto de partida.</h2>
        </div>
        <div className="steps-grid">
          {[
            {
              title: "Envie uma mensagem",
              description: "Entre em contato pelo WhatsApp do escritório para iniciar a conversa.",
            },
            {
              title: "Conte o que você precisa",
              description:
                "Apresente brevemente sua necessidade, sem enviar documentos ou informações sensíveis neste primeiro contato.",
            },
            {
              title: "Conheça os próximos passos",
              description:
                "Receba informações sobre o atendimento, o agendamento e como seguir com sua solicitação.",
            },
          ].map((step, i) => (
            <div className="step" key={step.title}>
              <span className="step-number">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
