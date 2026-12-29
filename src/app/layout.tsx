import { IBM_Plex_Mono } from "next/font/google";
import type { Metadata } from "next";

import "./globals.css";

const fonteMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fonte-mono-base",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arthur DC Ramos",
  description:
    "Portfólio de Arthur DC Ramos. Desenvolvedor de software · Design gráfico · Modelagem 3D",
  alternates: {
    canonical: "https://arthurdcramos.github.io/Portifolio/",
  },
  icons: {
    icon: "/Portifolio/images/FavLogo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
     lang="pt-BR"
    className={fonteMono.variable}
    data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}