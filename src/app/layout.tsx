import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ThemeColorMeta } from "@/components/layout/ThemeColorMeta";
import "./globals.css";

export const metadata: Metadata = {
  title: "गाँव का हिसाब — Gaon Ka Hisaab",
  description: "आपकी ग्राम पंचायत के रोज़गार और ख़र्च का सरल हिंदी हिसाब",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.svg",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="hi">
      <head>
        <ThemeColorMeta />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-ink">{children}</body>
    </html>
  );
}
