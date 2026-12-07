import Link from "next/link";
import { OfficeBrand } from "../molecules/office-brand";
import { office, whatsappLink } from "@/lib/office";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-top">
          <div>
            <OfficeBrand />
            <p>Orientação jurídica com clareza, atenção ao seu contexto e responsabilidade.</p>
          </div>
          <div>
            <span className="footer-heading">RESPONSÁVEL</span>
            <div className="footer-details">
              {office.lawyer}
              <br />
              {office.registration || "[OAB/UF — informar inscrição]"}
              <br />
              {office.location}
            </div>
          </div>
          <div>
            <span className="footer-heading">CONTATO</span>
            <div className="footer-details">
              <a
                href={whatsappLink(office.whatsapp) || undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp · {office.whatsappDisplay}
              </a>
              <br />
              Atuação em Direito Empresarial
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} {office.name}. Todos os direitos reservados.
          </span>
          <Link href="/privacidade">
            Política de privacidade <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <p className="footer-disclaimer">
          As informações deste site são gerais e não substituem uma consulta jurídica. Conteúdo
          institucional sujeito à revisão conforme as regras de publicidade profissional aplicáveis.
        </p>
      </div>
    </footer>
  );
}
