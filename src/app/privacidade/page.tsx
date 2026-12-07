import type { Metadata } from "next";
import { PrivacyTemplate } from "@/presentation/components/templates/privacy-template";
export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Informações sobre privacidade e contato pelo WhatsApp do escritório.",
  openGraph: {
    title: "Política de privacidade",
    description: "Saiba sobre os dados envolvidos ao acessar a página e entrar em contato.",
  },
};
export default function PrivacyPage() {
  return <PrivacyTemplate />;
}
