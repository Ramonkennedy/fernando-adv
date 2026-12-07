"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../atoms/button";
import { OfficeBrand } from "../molecules/office-brand";
import { WhatsAppButton } from "../molecules/whatsapp-button";
import { office } from "@/lib/office";
const navigation = [
  { label: "Áreas de atuação", id: "atuacao" },
  { label: "O escritório", id: "escritorio" },
  { label: "Como funciona", id: "contato" },
  { label: "Dúvidas", id: "duvidas" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Link href="/" aria-label={`${office.name} — início`}>
          <OfficeBrand />
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a href={`#${item.id}`} key={item.id}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-contact">
          <WhatsAppButton compact>Falar pelo WhatsApp</WhatsAppButton>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu-trigger"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação no celular">
          {navigation.map((item) => (
            <a href={`#${item.id}`} key={item.id} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
