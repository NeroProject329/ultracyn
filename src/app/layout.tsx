import type { Metadata } from "next";
import "./globals.css";
import { WhatsAppProvider } from "@/components/providers/WhatsAppProvider";

export const metadata: Metadata = {
  title: "UltraCyn | Inteligência Financeira",
  description:
    "Soluções financeiras online com análise, orientação e atendimento especializado.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <WhatsAppProvider>{children}</WhatsAppProvider>
      </body>
    </html>
  );
}