import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ToastProvider } from "@/components/ui/Toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ClipSave - Download Your Social Media Videos Safely",
  description:
    "Download videos from Instagram, Facebook, and Terabox that you own or have permission to use. Fast, secure, and compliant with platform terms.",
  keywords: [
    "video downloader",
    "Instagram download",
    "Facebook download",
    "Terabox download",
    "social media",
    "legal video download",
  ],
  authors: [{ name: "ClipSave" }],
  openGraph: {
    title: "ClipSave - Download Your Social Media Videos Safely",
    description:
      "Download videos from Instagram, Facebook, and Terabox that you own or have permission to use.",
    type: "website",
    url: "https://clipsave.example",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClipSave - Download Your Social Media Videos Safely",
    description:
      "Download videos from Instagram, Facebook, and Terabox that you own or have permission to use.",
  },
};

import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased selection:bg-primary/30`}>
        <ToastProvider>
          <AnimatedBackground />
          <div className="relative flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}


