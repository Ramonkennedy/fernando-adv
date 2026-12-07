import { HeroSection } from "../organisms/hero-section";
import { PracticeAreasSection } from "../organisms/practice-areas-section";
import { AboutSection } from "../organisms/about-section";
import { ContactStepsSection } from "../organisms/contact-steps-section";
import { FaqSection } from "../organisms/faq-section";
import { ContactSection } from "../organisms/contact-section";
import { Check, MessageSquare, ShieldCheck } from "lucide-react";
import { WhatsAppButton } from "../molecules/whatsapp-button";
import { SiteHeader } from "../organisms/site-header";
import { SiteFooter } from "../organisms/site-footer";
export function HomeTemplate() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <HeroSection />
        <div className="values-band">
          <div className="page-container values-inner">
            <div className="value-item">
              <MessageSquare />
              <span>Comunicação clara</span>
            </div>
            <div className="value-item">
              <ShieldCheck />
              <span>Condução responsável</span>
            </div>
            <div className="value-item">
              <Check />
              <span>Atenção à sua situação</span>
            </div>
          </div>
        </div>
        <PracticeAreasSection />
        <AboutSection />
        <ContactStepsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <div className="floating-contact">
        <WhatsAppButton floating />
      </div>
      <div className="mobile-contact">
        <WhatsAppButton />
      </div>
    </>
  );
}
