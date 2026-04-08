import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import { ScrollToTop } from "@/components/ScrollToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sonno Colchões — O sono que você merece",
  description: "Há mais de 20 anos levando conforto e qualidade de vida para milhares de famílias. Colchões premium com garantia de 10 anos e 30 noites de teste.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <ScrollToTop />
          {children}
        </Providers>
      </body>
    </html>
  );
}
