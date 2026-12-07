import { Faq } from "./faq";
export function FaqSection() {
  return (
    <section id="duvidas" className="section faq-section">
      <div className="page-container faq-layout">
        <div className="faq-intro">
          <span className="eyebrow">Perguntas frequentes</span>
          <h2>
            Mais clareza,
            <br />
            desde o início.
          </h2>
          <p>Algumas informações para o seu primeiro contato com o escritório.</p>
        </div>
        <Faq />
      </div>
    </section>
  );
}
