import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OfficeBrand } from "../molecules/office-brand";
import { office } from "@/lib/office";
export function PrivacyTemplate() {
  return (
    <>
      <header className="site-header">
        <div className="page-container header-inner">
          <Link href="/">
            <OfficeBrand />
          </Link>
        </div>
      </header>
      <main className="page-container privacy-page">
        <Link href="/" className="privacy-back">
          <ArrowLeft size={15} /> Voltar ao início
        </Link>
        <h1>Política de privacidade</h1>
        <p>Documento inicial para revisão e complementação pelo escritório antes da publicação.</p>
        <h2>Sobre esta página</h2>
        <p>
          Esta página apresenta informações institucionais do {office.name}. Não há formulário para
          envio de documentos, relatos ou outros dados pessoais.
        </p>
        <h2>Contato pelo WhatsApp</h2>
        <p>
          Ao clicar em um botão de contato, você é direcionado ao WhatsApp, um serviço externo com
          suas próprias políticas. A mensagem sugerida só é enviada se você confirmar o envio no
          WhatsApp. Evite compartilhar informações sensíveis antes de receber orientação do
          escritório.
        </p>
        <h2>Uso de informações pessoais</h2>
        <p>
          [O escritório deve informar a identidade do controlador, finalidades e bases legais do
          tratamento, prazos de retenção e destinatários dos dados recebidos no atendimento.]
        </p>
        <h2>Serviços e recursos externos</h2>
        <p>
          A página carrega fontes do Google Fonts e pode usar recursos de infraestrutura da
          hospedagem. Esses serviços podem receber informações técnicas como endereço IP.
          [Complementar as informações sobre registros técnicos, cookies e serviços efetivamente
          utilizados após revisão da hospedagem.]
        </p>
        <h2>Seus direitos e contato</h2>
        <p>
          Para perguntas sobre privacidade, entre em contato com o escritório pelo WhatsApp{" "}
          {office.whatsappDisplay}. [Informar o canal específico para solicitações sobre dados
          pessoais e os procedimentos para exercício dos direitos previstos na LGPD.]
        </p>
      </main>
    </>
  );
}
