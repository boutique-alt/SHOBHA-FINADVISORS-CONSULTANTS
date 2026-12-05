import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import {
  Award,
  CheckCircle2,
  ArrowRight,
  Target,
  ChevronRight,
  Network,
  MapPin,
  Shield,
} from "lucide-react";

export const metadata = {
  title: `About Us & Leadership | ${siteConfig.brand.legalName}`,
  description: `Meet Founder & Director ${siteConfig.leadership.founder.name} (19+ years across HDFC Bank, Bank of America & Standard Chartered) and the Board of Directors of ${siteConfig.brand.legalName}.`,
};

export default function AboutPage() {
  const { founder, directors } = siteConfig.leadership;

  const steps = [
    {
      num: "01",
      title: "Goal, Risk & Requirement Assessment",
      desc: "A confidential review of your financial objectives, cash flows, risk profile, or credit requirements before structuring any solution.",
    },
    {
      num: "02",
      title: "Risk-Mitigated Strategy & Structuring",
      desc: "Applying institutional risk, compliance, and asset-allocation frameworks across loans, wealth management, and asset portfolios.",
    },
    {
      num: "03",
      title: "Instrument / Lender Alignment",
      desc: "Matching your requirement with suitable banks, NBFCs, mutual funds, insurance, or consulting programs with transparent documentation.",
    },
    {
      num: "04",
      title: "Execution, Delivery & Value Stewardship",
      desc: "Hands-on coordination through sanction, disbursement, portfolio execution, or training delivery—focused on long-term value creation.",
    },
  ];

  return (
    <div className="bg-[#FAF6EE] text-[#172B23] min-h-screen">
      {/* HEADER SECTION */}
      <section className="relative pt-12 pb-14 md:pt-20 md:pb-20 bg-gradient-to-b from-[#F7F1E5] via-[#FAF6EE] to-[#FAF6EE] border-b border-[#E8DFCE] overflow-hidden">
        {/* Soft Golden Ambient Orbs & Arcs */}
        <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#D6B265]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-8 left-8 w-96 h-48 border-t border-[#D6B265]/25 rounded-tl-[120px] pointer-events-none hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#D6B265]/40 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8F6B1D] shadow-sm mb-5">
            <Award className="w-3.5 h-3.5 text-[#B88728]" />
            <span>Board &amp; Institutional Leadership</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#172B23] tracking-normal max-w-4xl mx-auto leading-[1.3] sm:leading-[1.26]">
            Rooted in <span className="text-[#B88728]">Integrity, Global Rigour</span> &amp; Long-Term Value Creation
          </h1>

          <div className="w-14 h-[2px] bg-[#D6B265] mx-auto mt-5 mb-5 rounded-full" />

          <p className="text-sm sm:text-base text-[#41544B] max-w-3xl mx-auto leading-relaxed">
            {siteConfig.brand.legalName} empowers individuals, entrepreneurs, and businesses to make informed financial decisions, mitigate risks, and achieve sustainable growth through practical and strategic financial solutions.
          </p>
        </div>
      </section>

      {/* CORE LEADERSHIP PROFILE & BOARD OF DIRECTORS */}
      <section className="py-14 sm:py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* FOUNDER & DIRECTOR: MR. SUBRATA MALAKAR */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 md:p-12 border border-[#D6B265]/40 shadow-xl shadow-[#0E3B2C]/8 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Image Column */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-[#D6B265] bg-[#0E3B2C] shadow-xl">
                {founder.imagePath ? (
                  <Image
                    src={founder.imagePath}
                    alt={founder.name}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-serif text-4xl font-bold text-[#D6B265]">
                      {founder.initials}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-4">
                <h2 className="text-2xl font-serif font-bold text-[#172B23]">
                  {founder.name}
                </h2>
                <p className="text-sm text-[#B88728] font-bold mt-0.5">
                  {founder.role}
                </p>
                <div className="mt-2 inline-block bg-[#FAF6EE] text-[#8F6B1D] text-xs px-3.5 py-1 rounded-full border border-[#D6B265]/40 font-semibold tracking-wide">
                  {founder.badge}
                </div>
              </div>

              {/* Credential Badges */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                {founder.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="px-2.5 py-1 rounded-md bg-[#F4F0E7] border border-[#D6B265]/30 text-[10.5px] font-bold text-[#172B23] font-nav"
                  >
                    {cred}
                  </span>
                ))}
              </div>
            </div>

            {/* Profile Narrative Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="border-b border-[#E8DFCE] pb-4">
                <h3 className="text-lg sm:text-xl font-serif font-bold text-[#172B23]">
                  {founder.headline}
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#B88728] mt-1.5 font-bold">
                  {founder.subHeadline}
                </p>
              </div>

              {founder.bioParagraphs.map((para, index) => (
                <p
                  key={index}
                  className="text-xs sm:text-sm text-[#41544B] leading-relaxed"
                >
                  {para}
                </p>
              ))}

              {/* Core Strengths */}
              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#172B23] mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#B88728]" />
                  <span>Core Strengths &amp; Advisory Depth</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#41544B]">
                  {founder.strengths.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE] hover:border-[#D6B265]/70 hover:bg-white hover:shadow-xs transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#172B23]">{item.title}:</strong>{" "}
                        {item.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOARD OF DIRECTORS */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-[#8F6B1D] font-bold font-nav">
              Board of Directors
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#172B23]">
              Leadership Driving Governance &amp; Strategic Execution
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {directors.map((dir) => (
              <div
                key={dir.name}
                className="bg-white rounded-2xl p-6 border border-[#D6B265]/40 shadow-md hover:shadow-xl hover:border-[#D6B265] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-2 border-[#D6B265] bg-[#0E3B2C] shadow-md mb-4 flex items-center justify-center">
                  {dir.imagePath ? (
                    <Image
                      src={dir.imagePath}
                      alt={`${dir.name} - ${dir.role}`}
                      fill
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 rounded-full border-2 border-[#D6B265]/60 bg-[#09291E] flex items-center justify-center mb-1.5">
                        <span className="font-serif text-2xl font-bold text-[#D6B265] tracking-wider">
                          {dir.initials}
                        </span>
                      </div>
                      <span className="text-[9px] font-nav uppercase tracking-[0.18em] text-[#E9CB87]">
                        Board Director
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-serif font-bold text-[#172B23]">
                  {dir.name}
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#B88728] font-bold mt-1 font-nav">
                  {dir.role}
                </p>
                <p className="text-xs text-[#586C62] mt-2 leading-relaxed">
                  {siteConfig.brand.shortName} Finadvisors &amp; Consultants Pvt. Ltd.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ADVISORY PILLARS & GOVERNANCE SHOWCASE */}
        <div className="bg-gradient-to-br from-[#FAF6EE] to-[#F4ECE0] rounded-2xl p-6 sm:p-10 border border-[#D6B265]/50 shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#D6B265]/30 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D6B265]/40 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6B1D] mb-2">
                <Network className="w-3.5 h-3.5 text-[#B88728]" />
                <span>Integrated Advisory Model</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#172B23] tracking-normal">
                Loans, Wealth, Asset Management &amp; Professional Consulting
              </h3>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#8F6B1D] bg-white/80 px-3.5 py-1.5 rounded-lg border border-[#D6B265]/30">
              <MapPin className="w-3.5 h-3.5 text-[#B88728]" />
              <span>Rajarhat, Kolkata • Global Experience</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#41544B] leading-relaxed mb-6">
            From our advisory office in Tentultala, Rajarhat, Kolkata, {siteConfig.brand.legalName} serves individuals, students, entrepreneurs, and corporate enterprises across five core verticals—combining institutional risk discipline with ethical, client-centric guidance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#172B23] mb-1 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#B88728]" />
                <span>Risk &amp; Compliance First</span>
              </p>
              <p className="text-[#586C62] leading-relaxed">
                Grounded in 19+ years of international banking governance, internal audit, and regulatory rigour.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#172B23] mb-1">
                End-to-End Credit &amp; Wealth Suite
              </p>
              <p className="text-[#586C62] leading-relaxed">
                9 tailored loan verticals alongside holistic wealth management and multi-asset investment solutions.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#172B23] mb-1">
                Education &amp; Corporate Training
              </p>
              <p className="text-[#586C62] leading-relaxed">
                Dedicated consulting and structured training programs empowering students and working professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTION METHODOLOGY ROADMAP */}
      <section className="py-16 sm:py-20 bg-[#F7F1E5] border-t border-[#E8DFCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#8F6B1D] font-bold">
              Advisory Methodology
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#172B23] tracking-normal leading-[1.32] sm:leading-[1.28]">
              How We Turn Financial Goals into Sustainable Outcomes
            </h2>
            <div className="w-12 h-[2px] bg-[#D6B265] mx-auto mt-2 mb-3 rounded-full" />
            <p className="text-xs sm:text-sm text-[#586C62]">
              A transparent, 4-stage advisory framework anchored in confidentiality, clarity, and execution excellence.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="hidden lg:block absolute top-11 left-12 right-12 h-[1px] bg-gradient-to-r from-[#D6B265]/20 via-[#D6B265]/60 to-[#D6B265]/20 pointer-events-none" />
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="relative z-10 bg-white rounded-xl p-6 border border-[#E8DFCE] hover:border-[#D6B265] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0E3B2C]/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-serif font-bold text-[#D6B265] mb-3 block">
                    {st.num}
                  </span>
                  <h3 className="text-base font-serif font-bold text-[#172B23] mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#586C62] leading-relaxed">
                    {st.desc}
                  </p>
                </div>
                <div className="mt-6 pt-3.5 border-t border-[#FAF6EE] flex items-center justify-between text-[11px] font-bold text-[#8F6B1D]">
                  <span>STAGE {st.num}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#B88728]" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#DFB258] via-[#CF9D38] to-[#BC8622] text-[#132A21] hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.99] shadow-lg shadow-[#CF9D38]/25 transition-all"
            >
              <span>Schedule a Confidential Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
