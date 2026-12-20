import { CompanyData } from "@/components/StructuredData";
import { origin } from "@/lib/seo";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { LenisProvider } from "@/components/LenisProvider";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Find information on SKG Pharma products, read your medicine label in English or Hindi, and contact our team for customer, pharmacy and clinic enquiries.",
  keywords: [
    "SKG Pharma",
    "Pharma India",
    "quality medicines India",
    "SKG Pharma product information",
    "ISO 9001:2015 pharma",
    "herbal formulations",
    "Anamol-P",
    "GD-REX",
    "Lycomin-V",
    "Calci K27",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <CompanyData />
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </LenisProvider>
      </body>
    </html>
  );
}
