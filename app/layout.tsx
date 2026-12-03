import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.brand.legalName} | Investment & Loan Advisory`,
  description:
    "Strategic investment planning, mutual funds, wealth management, business loans, home loans, and financial consulting by SHOBHA-FINADVISORS & CONSULTANTS PRIVATE LIMITED, led by Mr. Subrata Malakar.",
  keywords: [
    "SHOBHA-FINADVISORS & CONSULTANTS PRIVATE LIMITED",
    "Subrata Malakar",
    "Investment Advisory India",
    "Mutual Funds & SIP Planning",
    "Business & MSME Loans",
    "Home Loan & Loan Against Property",
    "Wealth Management & Financial Consulting",
    "Kolkata Financial Advisor",
  ],
  authors: [{ name: siteConfig.brand.legalName }],
  openGraph: {
    title: `${siteConfig.brand.legalName} — Investment & Loan Advisory`,
    description:
      "Holistic investment strategy, wealth creation, and tailored loan solutions under one trusted advisory roof.",
    url: siteConfig.brand.websiteUrl,
    siteName: siteConfig.brand.legalName,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Cinzel:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#09291E] text-[#FAF6EE] antialiased selection:bg-[#D6B46A] selection:text-[#09291E]">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
