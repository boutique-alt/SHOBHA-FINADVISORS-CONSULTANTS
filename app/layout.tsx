import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContactButton } from "@/components/FloatingContactButton";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.brand.legalName} | Loans, Wealth & Asset Advisory`,
  description:
    "Led by Founder & Director Mr. Subrata Malakar (19+ years across HDFC Bank, Bank of America & Standard Chartered). Offering Loan Services, Wealth Management, Asset Management, Education & Career Consulting, and Corporate Trainings in Kolkata.",
  keywords: [
    "SHOBHA-FINADVISORS & CONSULTANTS PRIVATE LIMITED",
    "Subrata Malakar",
    "Business Loan MSME Loan Kolkata",
    "Home Loan Loan Against Property Rajarhat",
    "Wealth Management Services",
    "Asset Management Mutual Funds Insurance",
    "Education and Career Consulting",
    "Corporate and Financial Trainings",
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
        <FloatingContactButton />
      </body>
    </html>
  );
}
