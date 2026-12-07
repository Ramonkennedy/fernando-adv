import { office } from "@/lib/office";
import Image from "next/image";
export function AboutSection() {
  return (
    <section id="escritorio" className="section about-section">
      <div className="page-container about-layout">
        <div className="about-portrait">
          {office.portraitUrl ? (
            <Image
              src={office.portraitUrl}
              alt={`Advogado ${office.lawyer}`}
              loading="lazy"
              className="hero-portrait"
              width={640}
              height={800}
              unoptimized
            />
          ) : (
            <>
              <span className="portrait-monogram" aria-hidden="true">
                FN
              </span>
              <small>Fotografia do profissional a inserir</small>
            </>
          )}
        </div>
        <div className="about-copy">
          <span className="eyebrow">O escritório</span>
          <h2>
            Antes de orientar,
            <br />é preciso ouvir.
          </h2>
          <p>
            O {office.name} atua em Direito Empresarial no {office.location}. Nossa proposta de
            atendimento é compreender o contexto de cada pessoa e oferecer informações jurídicas de
            forma clara e acessível.
          </p>
          <p>
            Atenção às suas dúvidas, transparência na comunicação e responsabilidade na condução de
            cada situação são os princípios que orientam essa abordagem.
          </p>
          <div className="lawyer-signature">
            <strong>{office.lawyer}</strong>
            <span className="pending-field">
              Advogado responsável · {office.registration || "[OAB/UF — informar inscrição]"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
