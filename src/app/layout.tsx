import {
  IBM_Plex_Mono,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import { Barlow } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";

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

const ibmPlex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${ibmPlex.variable} ${inter.variable} ${spaceGrotesk.variable} ${barlow.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
