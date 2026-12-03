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
} from "lucide-react";

export const metadata = {
  title: `About Us & Leadership | ${siteConfig.brand.legalName}`,
  description: `Learn about ${siteConfig.brand.legalName} and Founder & Director ${siteConfig.leadership.founder.name}. Trusted investment advisory, mutual funds, wealth planning, and business & personal loan solutions.`,
};

export default function AboutPage() {
  const { founder } = siteConfig.leadership;

  const steps = [
    {
      num: "01",
      title: "Financial Goal & Requirement Assessment",
      desc: "We begin with a confidential review of your income profile, existing investments, cash flows, or borrowing needs to understand your exact objectives.",
    },
    {
      num: "02",
      title: "Tailored Investment & Credit Strategy",
      desc: "Designing a balanced financial roadmap—whether structuring goal-based SIPs and asset allocation or identifying the optimal loan product and tenure.",
    },
    {
      num: "03",
      title: "Fund / Lender Selection & Documentation",
      desc: "Shortlisting suitable mutual fund schemes or matching your credit profile with banks and NBFCs while organizing clean, compliant documentation.",
    },
    {
      num: "04",
      title: "Execution, Disbursement & Ongoing Review",
      desc: "Seamless onboarding or sanction coordination through final disbursement, followed by periodic portfolio reviews as your goals evolve.",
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
            <span>Leadership &amp; Advisory Philosophy</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#172B23] tracking-normal max-w-4xl mx-auto leading-[1.3] sm:leading-[1.26]">
            Aligning <span className="text-[#B88728]">Wealth Creation</span> &amp; Smart Financing for Every Stage of Growth
          </h1>

          <div className="w-14 h-[2px] bg-[#D6B265] mx-auto mt-5 mb-5 rounded-full" />

          <p className="text-sm sm:text-base text-[#41544B] max-w-3xl mx-auto leading-relaxed">
            {siteConfig.brand.legalName} is built on the belief that sound financial decisions require both clarity and trust. We bring disciplined investment guidance and structured loan consulting together under one dedicated advisory roof.
          </p>
        </div>
      </section>

      {/* CORE LEADERSHIP PROFILE & ADVISORY PILLARS */}
      <section className="py-14 sm:py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* LEADER: MR. SUBRATA MALAKAR */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 md:p-12 border border-[#D6B265]/40 shadow-xl shadow-[#0E3B2C]/8 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Image / Monogram Column */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border-2 border-[#D6B265] bg-[#0E3B2C] shadow-xl flex items-center justify-center">
                {founder.imagePath ? (
                  <Image
                    src={founder.imagePath}
                    alt={founder.name}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center px-4">
                    <div className="w-24 h-24 rounded-full border-2 border-[#D6B265]/60 bg-[#09291E] flex items-center justify-center mb-3">
                      <span className="font-serif text-4xl font-bold text-[#D6B265] tracking-wider">
                        {founder.initials}
                      </span>
                    </div>
                    <span className="text-[10px] font-nav uppercase tracking-[0.22em] text-[#E9CB87]">
                      {siteConfig.brand.shortName} Finadvisors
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
                  <span>Core Strengths &amp; Advisory Focus</span>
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

        {/* ADVISORY NETWORK & CLIENT APPROACH SHOWCASE */}
        <div className="bg-gradient-to-br from-[#FAF6EE] to-[#F4ECE0] rounded-2xl p-6 sm:p-10 border border-[#D6B265]/50 shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#D6B265]/30 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D6B265]/40 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6B1D] mb-2">
                <Network className="w-3.5 h-3.5 text-[#B88728]" />
                <span>Client-First Ecosystem</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#172B23] tracking-normal">
                Dedicated Wealth &amp; Lending Partnerships
              </h3>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#8F6B1D] bg-white/80 px-3.5 py-1.5 rounded-lg border border-[#D6B265]/30">
              <MapPin className="w-3.5 h-3.5 text-[#B88728]" />
              <span>Serving Individual Investors &amp; Businesses</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#41544B] leading-relaxed mb-6">
            {siteConfig.brand.legalName} brings together leading mutual fund platforms, financial planning frameworks, and strong banking &amp; NBFC relationships. Whether you are starting your first SIP or expanding your enterprise, our advisory ensures transparency, speed, and personalized attention.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#172B23] mb-1">
                Personalized Financial Mapping
              </p>
              <p className="text-[#586C62] leading-relaxed">
                Every recommendation is aligned with your cash flow, risk comfort, and future milestones.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#172B23] mb-1">
                Broad Banking &amp; NBFC Access
              </p>
              <p className="text-[#586C62] leading-relaxed">
                Structured loan matching across leading banks and institutions for competitive rates and terms.
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#172B23] mb-1">
                Transparent Long-Term Guidance
              </p>
              <p className="text-[#586C62] leading-relaxed">
                Clear communication, audit-ready documentation, and continuous post-execution support.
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
              How We Turn Financial Goals into Measurable Outcomes
            </h2>
            <div className="w-12 h-[2px] bg-[#D6B265] mx-auto mt-2 mb-3 rounded-full" />
            <p className="text-xs sm:text-sm text-[#586C62]">
              A transparent, 4-stage advisory framework designed for confident investing and timely credit execution.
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
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#DFB258] via-[#CF9D38] to-[#BC8622] text-[#132A21] hover:brightness-105 active:scale-[0.99] shadow-lg shadow-[#CF9D38]/25 transition-all"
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
