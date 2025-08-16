import { Nunito_Sans } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Visão computacional de EPI's",
  description: "Solução criada para detectar o uso incorreto de EPI's em setores que são obrigatório.",
};

const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`antialiased ${nunito.className}`}>
        {children}
      </body>
    </html>
  );
}
