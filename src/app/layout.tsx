import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Manrope } from "next/font/google";
import { businessConfig } from "@/config/business";
import { siteContent } from "@/config/content";
import { fillTemplate } from "@/lib/business";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const metaTitle = `${businessConfig.name} | ${fillTemplate(siteContent.meta.title)}`;
const metaDescription = fillTemplate(siteContent.meta.description);

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  openGraph: {
    title: metaTitle,
    description: metaDescription,
    type: "website",
    siteName: businessConfig.name,
    locale: businessConfig.locale.replace("-", "_"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Debe coincidir con --background en globals.css.
  themeColor: businessConfig.theme.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang={businessConfig.locale}
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
