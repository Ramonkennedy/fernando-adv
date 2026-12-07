import { ArrowUpRight } from "lucide-react";
import { Button } from "../atoms/button";
import { office, whatsappLink } from "@/lib/office";
import type { ReactNode } from "react";
export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-4Z" />
      <path d="M8.3 7.5c-.7 0-1.1.8-1.1 1.5 0 2.4 3.6 6 6.5 6.5.9.2 2-.4 2.2-1.2l.1-.8-2.5-1.1-.8 1c-1.4-.6-2.5-1.7-3.1-3.1l.8-.8-1-2Z" />
    </svg>
  );
}
export function WhatsAppButton({
  children = "Conversar pelo WhatsApp",
  area,
  compact = false,
  floating = false,
}: {
  children?: ReactNode;
  area?: string;
  compact?: boolean;
  floating?: boolean;
}) {
  const href = whatsappLink(office.whatsapp, area);
  if (!href)
    return (
      <Button variant="premium" disabled title="Número de WhatsApp pendente">
        WhatsApp a configurar
      </Button>
    );
  return (
    <Button
      asChild
      variant={floating ? "whatsapp" : "premium"}
      size={floating ? "icon" : compact ? "default" : "lg"}
      className={floating ? "whatsapp-floating-button" : "whatsapp-button"}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={floating ? "Falar pelo WhatsApp" : undefined}
        title={floating ? "Falar pelo WhatsApp" : undefined}
      >
        <WhatsAppIcon />
        {!floating && (
          <>
            {children}
            <ArrowUpRight className="cta-arrow" />
          </>
        )}
      </a>
    </Button>
  );
}
