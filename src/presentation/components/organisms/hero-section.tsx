import { MapPin } from "lucide-react";
import Image from "next/image";
import { WhatsAppButton } from "../molecules/whatsapp-button";
import { office } from "@/lib/office";
export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-container hero-inner">
        <Image
          src="/images/graphite-legal-editorial.png"
          alt=""
          className="hero-editorial"
          fetchPriority="high"
          width={1536}
          height={1024}
          sizes="100vw"
          preload
        />
        <div className="hero-copy">
          <span className="eyebrow">Direito Empresarial · Distrito Federal</span>
          <h1 id="hero-title">
            {office.name}
            <br />
            <em>
              Advocacia &<br />
              consultoria jurídica.
            </em>
          </h1>
          <p className="hero-description">
            Um olhar atento à sua situação, uma orientação que você entende. Atuação em Direito
            Empresarial no {office.location}, com atendimento ao público geral.
          </p>
          <div className="hero-cta">
            <WhatsAppButton />
          </div>
          <p className="hero-note">Conte brevemente sua situação para iniciar o atendimento.</p>
          <span className="hero-location">
            <MapPin />
            {office.location}
          </span>
        </div>
        <span className="hero-editorial-caption" aria-hidden="true">
          CLAREZA. ATENÇÃO. RESPONSABILIDADE.
        </span>
      </div>
    </section>
  );
}
