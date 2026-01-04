import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { DesktopHeader } from "@/components/layout/desktop-header";
import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "D'LAY - Plus Size Fashion",
    template: "%s | D'LAY",
  },
  description: "Plus size fashion store - Elbise, bluz, kombinler ve daha fazlası",
  keywords: ["plus size", "elbise", "bluz", "kombin", "büyük beden"],
  authors: [{ name: "D'LAY" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "D'LAY",
    title: "D'LAY - Plus Size Fashion",
    description: "Plus size fashion store",
  },
  twitter: {
    card: "summary_large_image",
    title: "D'LAY - Plus Size Fashion",
    description: "Plus size fashion store",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <DesktopHeader />
          <MobileHeader />
          {children}
          <Footer />
          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}
