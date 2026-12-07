import type { Metadata } from "next";
import type { ReactNode } from "react";
import { office } from "@/lib/office";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: office.name, template: `%s | ${office.name}` },
  description: "Orientação jurídica clara e atendimento responsável no Distrito Federal.",
  openGraph: { type: "website", locale: "pt_BR", siteName: office.name },
  twitter: { card: "summary" },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* App Router: the root layout shares these fonts across every route. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Newsreader:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
