import type { Metadata } from "next";
import { HomeTemplate } from "@/presentation/components/templates/home-template";
import { office } from "@/lib/office";
export const metadata: Metadata = {
  title: `Direito Empresarial no Distrito Federal | ${office.name}`,
  description:
    "Orientação jurídica clara para decisões importantes. Conheça o escritório e entre em contato pelo WhatsApp.",
  openGraph: {
    title: `${office.name} | Direito Empresarial`,
    description: "Clareza, atenção e responsabilidade na orientação jurídica.",
  },
};
export default function HomePage() {
  return <HomeTemplate />;
}
