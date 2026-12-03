import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IM_Fell_English, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import Ambient from "@/components/Ambient";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const display = IM_Fell_English({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const ui = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Lazarus: raise your dead links", template: "%s | Lazarus" },
  description:
    "Scan a GitHub repository for dead or broken links in its markdown files, then bring each one back with a saved copy or a checked replacement.",
};

export const viewport: Viewport = {
  themeColor: "#0a0d16",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${ui.variable} ${mono.variable}`}>
      <body>
        <Ambient />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
