import { ArrowUpRight, Building2 } from "lucide-react";
import { Button } from "../atoms/button";
import { office, whatsappLink } from "@/lib/office";
export function PracticeAreasSection() {
  return (
    <section id="atuacao" className="section">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Nossa atuação</span>
            <h2>
              Direito próximo da
              <br />
              sua realidade.
            </h2>
          </div>
          <p>
            Cada situação tem seu contexto. Conheça a área de atuação do escritório e encontre um
            caminho para esclarecer suas dúvidas.
          </p>
        </div>
        <div className="areas-grid">
          {office.areas.map((area) => {
            const href = whatsappLink(office.whatsapp, area.name);
            return (
              <article className="area-card" key={area.name}>
                <div className="area-icon">
                  <Building2 />
                </div>
                <div>
                  <h3>{area.name}</h3>
                  <p>{area.description}</p>
                </div>
                <div className="area-contact">
                  {href && (
                    <Button variant="link" className="area-link" asChild>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        Conversar sobre essa área
                        <ArrowUpRight />
                      </a>
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
