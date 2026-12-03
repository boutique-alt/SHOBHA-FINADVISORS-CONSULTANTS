import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import {
  Building2,
  ShieldCheck,
  TrendingUp,
  Coins,
  Landmark,
  CheckCircle2,
  ArrowRight,
  Users,
  PhoneCall,
  PieChart,
  Compass,
} from "lucide-react";

export default function HomePage() {
  const services = [
    {
      title: "Mutual Funds & SIP Planning",
      tag: "Flagship Wealth",
      desc: "Disciplined goal-based wealth creation through curated mutual fund portfolios, systematic investment plans (SIPs), and risk-aligned asset allocation.",
      points: [
        "Goal-mapped SIPs for wealth creation, education & milestones",
        "Diversified equity, hybrid & debt fund selection",
        "Periodic portfolio review and rebalancing guidance",
      ],
      icon: TrendingUp,
      highlight: true,
    },
    {
      title: "Portfolio & Fixed Income Advisory",
      tag: "Investment Strategy",
      desc: "Balanced portfolio structuring combining growth-oriented investments with stable fixed-income avenues for long-term capital preservation.",
      points: [
        "Risk-adjusted asset allocation for individuals & families",
        "Fixed income, bonds & capital-protection strategies",
        "Transparent performance tracking and advisory support",
      ],
      icon: PieChart,
      highlight: false,
    },
    {
      title: "Business & MSME Loans",
      tag: "Growth Capital",
      desc: "Structured business financing solutions connecting enterprises and MSMEs with leading banks and NBFCs for expansion and operational liquidity.",
      points: [
        "Working capital (CC / OD), term loans & equipment finance",
        "MSME & collateral-light business credit structuring",
        "End-to-end documentation & bank coordination",
      ],
      icon: Landmark,
      highlight: false,
    },
    {
      title: "Home Loan & Loan Against Property",
      tag: "Property Finance",
      desc: "Unlock competitive housing finance or monetize residential and commercial property assets with favourable interest rates and tenures.",
      points: [
        "New home purchase, construction & balance transfer loans",
        "High-value Loan Against Property (LAP) for personal or business use",
        "Smooth legal, technical & sanction coordination",
      ],
      icon: Building2,
      highlight: false,
    },
    {
      title: "Tax-Saving & Retirement Planning",
      tag: "Long-Term Security",
      desc: "Proactive financial planning designed to optimize tax efficiency while building a dependable, inflation-resilient retirement corpus.",
      points: [
        "Tax-efficient ELSS & long-term wealth accumulation",
        "Structured post-retirement income & corpus planning",
        "Family financial protection and contingency readiness",
      ],
      icon: ShieldCheck,
      highlight: false,
    },
    {
      title: "Financial & Credit Structuring",
      tag: "Bespoke Advisory",
      desc: "Comprehensive financial consulting to streamline existing liabilities, improve credit readiness, and align borrowing with investment goals.",
      points: [
        "Debt consolidation & repayment optimization strategies",
        "Financial profiling for smoother bank & NBFC approvals",
        "Personal, professional & enterprise advisory support",
      ],
      icon: Coins,
      highlight: false,
    },
  ];

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="relative pt-6 sm:pt-8 md:pt-12 pb-8 sm:pb-12 overflow-hidden bg-[#FAF6EE] text-[#172B23] min-h-[660px] md:min-h-[720px] lg:min-h-[760px]">
        {/* Soft Golden Curvature Arc sweeping behind text on left */}
        <div className="absolute -top-12 -left-16 md:-top-20 md:-left-20 w-[360px] sm:w-[500px] md:w-[650px] h-[360px] sm:h-[500px] md:h-[650px] rounded-full border border-[#D6B265]/35 pointer-events-none z-10" />

        {/* Ambient Top Golden Glow */}
        <div
          className="absolute top-0 right-0 w-[350px] sm:w-[500px] md:w-[700px] h-[350px] sm:h-[500px] md:h-[700px] pointer-events-none opacity-30 z-0"
          style={{
            background:
              "radial-gradient(circle at 100% 0%, rgba(214, 178, 101, 0.35) 0%, transparent 65%)",
          }}
        />

        {/* Right Skyscraper Building Layer */}
        <div className="absolute top-0 right-0 w-[62%] sm:w-[56%] md:w-[50%] lg:w-[48%] h-full pointer-events-none select-none z-0">
          <div className="relative w-full h-[580px] sm:h-[680px] md:h-full">
            <Image
              src="/clean_circle_building.png"
              alt="Corporate Financial Advisory"
              fill
              className="md:hidden object-contain object-top object-right"
              priority
            />
            <Image
              src="/desktop_building_panorama.png"
              alt="Corporate Financial Advisory Panorama"
              fill
              className="hidden md:block object-cover object-top object-right"
              priority
            />
            {/* Seamless horizontal & bottom fade blending skyscraper into cream hero */}
            <div className="hidden md:block absolute inset-y-0 left-0 w-36 lg:w-48 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/65 to-transparent z-10 pointer-events-none" />
            <div className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF6EE]/85 to-transparent z-10 pointer-events-none" />
          </div>
        </div>

        {/* Desktop Golden Wave Ribbons */}
        <div className="hidden md:block absolute top-1/4 right-0 w-[450px] h-[300px] border-b border-[#D6B265]/30 rounded-bl-[200px] pointer-events-none z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          {/* Main Content Area */}
          <div className="relative pt-1 pb-4 w-[62%] sm:w-[58%] md:w-[54%] lg:w-[52%] z-20 animate-fade-up">
            {/* Top Short Gold Decorative Bar */}
            <div className="w-14 sm:w-16 h-[2.5px] bg-[#D6B265] mb-4 sm:mb-6" />

            {/* Main Headline */}
            <h1 className="text-[28px] sm:text-[38px] md:text-[46px] lg:text-[52px] font-serif font-bold text-[#172B23] tracking-normal leading-[1.24] sm:leading-[1.22] md:leading-[1.20]">
              Strategic <br />
              <span className="text-[#C59938] font-serif font-bold">
                Investment &amp; Loan
              </span>{" "}
              <br />
              Advisory You Can Trust
            </h1>

            {/* Second Short Gold Decorative Divider */}
            <div className="w-12 sm:w-14 h-[2px] bg-[#D6B265] my-3.5 sm:my-5" />

            {/* Descriptive Paragraph */}
            <p className="text-[12px] sm:text-[14px] md:text-[15.5px] text-[#41544B] leading-[1.62] font-body max-w-[280px] sm:max-w-[420px] md:max-w-xl">
              Empowering families, professionals, and businesses to build lasting wealth and access structured capital. Led by{" "}
              <strong className="text-[#172B23] font-semibold">
                {siteConfig.leadership.founder.name}
              </strong>
              , we deliver disciplined{" "}
              <strong className="text-[#B88728] font-semibold">
                Investment Planning
              </strong>
              , Mutual Funds, and tailored Business &amp; Personal Loans across India.
            </p>

            {/* Buttons */}
            <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-[230px] sm:max-w-none font-nav">
              <Link
                href="/contact"
                className="inline-flex items-center justify-between sm:justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#DFB963] via-[#D3A94C] to-[#C59938] text-[#132A21] hover:brightness-105 hover:-translate-y-0.5 shadow-md shadow-[#D3A94C]/25 transition-all uppercase"
              >
                <div className="flex sm:hidden flex-col text-left">
                  <span className="text-[10.5px] font-extrabold tracking-wider leading-tight">
                    EXPLORE ADVISORY
                  </span>
                  <span className="text-[10.5px] font-extrabold tracking-wider leading-tight">
                    SOLUTIONS
                  </span>
                </div>
                <span className="hidden sm:inline-block text-xs md:text-sm font-extrabold tracking-wider">
                  EXPLORE ADVISORY SOLUTIONS
                </span>
                <ArrowRight className="w-4 h-4 text-[#132A21] stroke-[2.5] shrink-0" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl text-xs md:text-sm font-bold text-[#172B23] bg-white hover:bg-[#FAF6EE] hover:-translate-y-0.5 border border-[#DFD8C8] shadow-sm hover:shadow transition-all whitespace-nowrap"
              >
                <Users className="w-4 h-4 text-[#C59938] shrink-0" />
                <span>Meet Our Leadership</span>
              </Link>
            </div>
          </div>

          {/* BOTTOM 3-COLUMN UNIFIED HIGHLIGHTS PANEL */}
          <div className="mt-8 sm:mt-12 md:mt-14 bg-[#FAF5EC]/95 backdrop-blur-md rounded-2xl p-4 sm:p-6 md:p-7 border border-[#D6B265]/40 shadow-lg shadow-[#D6B265]/12 relative z-30 animate-fade-up-delay">
            <div className="grid grid-cols-3 divide-x divide-[#D6B265]/35">
              {/* Highlight 1 */}
              <div className="px-1.5 sm:px-6 md:px-8 flex items-center sm:items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg bg-white border border-[#D6B265]/30 flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6 text-[#C59938]" />
                </div>
                <div>
                  <div className="text-base sm:text-2xl md:text-3xl font-serif font-bold text-[#172B23] leading-tight">
                    Trusted
                  </div>
                  <div className="text-[9.5px] sm:text-xs md:text-sm text-[#586C62] mt-0.5 leading-tight font-nav">
                    Client-First Advisory
                  </div>
                </div>
              </div>

              {/* Highlight 2 */}
              <div className="px-1.5 sm:px-6 md:px-8 flex items-center sm:items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg bg-white border border-[#D6B265]/30 flex items-center justify-center shrink-0 shadow-xs">
                  <Landmark className="w-4 h-4 sm:w-6 sm:h-6 text-[#C59938]" />
                </div>
                <div>
                  <div className="text-base sm:text-2xl md:text-3xl font-serif font-bold text-[#172B23] leading-tight">
                    360°
                  </div>
                  <div className="text-[9.5px] sm:text-xs md:text-sm text-[#586C62] mt-0.5 leading-tight font-nav">
                    Investments &amp; Loans
                  </div>
                </div>
              </div>

              {/* Highlight 3 */}
              <div className="px-1.5 sm:px-6 md:px-8 flex items-center sm:items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg bg-white border border-[#D6B265]/30 flex items-center justify-center shrink-0 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 sm:w-6 sm:h-6 text-[#C59938]" />
                </div>
                <div>
                  <div className="text-base sm:text-2xl md:text-3xl font-serif font-bold text-[#172B23] leading-tight">
                    End-to-End
                  </div>
                  <div className="text-[9.5px] sm:text-xs md:text-sm text-[#586C62] mt-0.5 leading-tight font-nav">
                    Planning to Execution
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Curved Golden Arc Line */}
        <div className="absolute bottom-2 right-10 w-80 md:w-[480px] h-32 md:h-44 border-t border-[#D6B265]/30 rounded-tl-[160px] pointer-events-none" />
      </section>

      {/* SECTION 2: SPECIAL SPOTLIGHT BANNER - DEEP FOREST EMERALD */}
      <section className="bg-gradient-to-r from-[#0C3527] via-[#114232] to-[#0C3527] border-y border-[#C6A15B]/35 py-14 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#C6A15B] text-[#132A21]">
                  Holistic Wealth &amp; Credit
                </span>
                <span className="text-xs text-[#E9CB87] tracking-widest uppercase font-nav">
                  Tailored Financial Solutions
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-normal leading-[1.3]">
                Integrated Investment Planning &amp; Customized Loan Solutions Under One Roof
              </h2>
              <p className="text-sm text-[#D7E6DF] max-w-3xl leading-relaxed">
                Whether you are building long-term family wealth through mutual funds and structured portfolios, or arranging timely capital for business expansion and property acquisition, {siteConfig.brand.legalName} guides every step with clarity and transparency.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#DFB963] to-[#C6A15B] hover:brightness-105 text-[#132A21] text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#C6A15B]/20"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#132A21]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES & SOLUTIONS SUITE - 2 CARDS PER ROW ON MOBILE, 3 ON DESKTOP */}
      <section className="py-12 sm:py-20 md:py-24 bg-[#F8F6F0] text-[#172B23] border-b border-[#E7E2D6] relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16 space-y-2 sm:space-y-3">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#8C6D2B] font-bold font-nav">
              Comprehensive Financial Suite
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#172B23] px-2 tracking-normal leading-[1.3] sm:leading-[1.28]">
              Investment &amp; Loan Solutions Built Around Your Financial Goals
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-[#41544B] px-2">
              From disciplined wealth creation and tax-efficient investments to structured business, MSME, and property financing.
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
            {services.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={idx}
                  className={`group relative overflow-hidden rounded-xl p-3.5 sm:p-6 md:p-8 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                    svc.highlight
                      ? "bg-white border-2 border-[#C6A15B] shadow-xl shadow-[#0E3B2C]/10"
                      : "bg-white hover:bg-[#FCFBF8] border border-[#E2DBD0] hover:border-[#C6A15B]/70 shadow-md hover:shadow-xl hover:shadow-[#0E3B2C]/10"
                  }`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#D6B265] to-transparent transition-opacity duration-300 ${
                      svc.highlight ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                  <div>
                    {/* Header with Icon and Tag */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3 sm:mb-6">
                      <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg bg-[#F4F0E7] border border-[#C6A15B]/30 group-hover:bg-[#0E3B2C] group-hover:border-[#0E3B2C] flex items-center justify-center group-hover:scale-105 transition-all duration-300 shrink-0">
                        <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-[#B88728] group-hover:text-[#D6B265] transition-colors duration-300" />
                      </div>
                      <span className="inline-block text-[8.5px] sm:text-[10px] font-nav uppercase tracking-wider text-[#8C6D2B] bg-[#F4F0E7] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded font-semibold border border-[#C6A15B]/20 w-fit">
                        {svc.tag}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-lg md:text-xl font-serif font-bold text-[#172B23] mb-1.5 sm:mb-3 group-hover:text-[#0E3B2C] transition-colors leading-snug">
                      {svc.title}
                    </h4>

                    <p className="text-[11px] sm:text-xs text-[#586C62] leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                      {svc.desc}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-1.5 sm:space-y-2.5 border-t border-stone-200 pt-2.5 sm:pt-4">
                      {svc.points.map((pt, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-[#41544B]"
                        >
                          <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C6A15B] shrink-0 mt-0.5" />
                          <span className="leading-tight sm:leading-normal">{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Link */}
                  <div className="pt-3 sm:pt-6 mt-3 sm:mt-6 border-t border-stone-100">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold text-[#8C6D2B] group-hover:text-[#0E3B2C] transition-colors font-nav"
                    >
                      <span>Inquire Solution</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: LEADERSHIP / ADVISORY PREVIEW - DEEP EMERALD */}
      <section className="py-20 bg-[#0F3D2E] text-white border-b border-[#C6A15B]/25 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D6B265] font-semibold font-nav">
                Leadership &amp; Stewardship
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-normal leading-[1.3] sm:leading-[1.26]">
                Guided by Clarity, Integrity &amp; Client-First Financial Advisory
              </h2>
              <p className="text-sm text-[#D7E6DF] leading-relaxed">
                {siteConfig.brand.legalName} was established with a clear purpose: helping individuals and businesses make sound investment decisions and secure the right financing without confusion or hidden complexity.
              </p>
              <p className="text-sm text-[#B5CEC2] leading-relaxed">
                Under the leadership of {siteConfig.leadership.founder.name}, every client mandate blends disciplined wealth planning with practical bank and NBFC coordination.
              </p>

              {/* Advisory Callout Box */}
              <div className="bg-[#164D3B]/90 rounded-lg p-3.5 border border-[#C6A15B]/35 flex items-start gap-3">
                <Compass className="w-5 h-5 text-[#D6B265] shrink-0 mt-0.5" />
                <p className="text-xs text-[#D7E6DF] leading-relaxed">
                  <strong className="text-white">Unified Financial Desk:</strong> From personalized SIP portfolios to structured business and property loans, we support clients through every financial milestone.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-xs font-semibold uppercase tracking-wider bg-[#164D3B] hover:bg-[#1D5B47] text-white border border-[#C6A15B]/45 transition-colors font-nav"
                >
                  <span>Read Leadership Profile</span>
                  <ArrowRight className="w-4 h-4 text-[#D6B265]" />
                </Link>
              </div>
            </div>

            {/* Right 2-Card Snapshot */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card 1: Subrata Malakar */}
              <div className="group bg-[#164D3B] rounded-xl p-6 border border-white/10 flex flex-col items-center text-center hover:border-[#C6A15B]/60 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#D6B265] bg-[#0B2B20] mb-4 relative shadow-lg flex items-center justify-center group-hover:ring-4 group-hover:ring-[#D6B265]/20 transition-all">
                  {siteConfig.leadership.founder.imagePath ? (
                    <Image
                      src={siteConfig.leadership.founder.imagePath}
                      alt={siteConfig.leadership.founder.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="font-serif text-2xl font-bold text-[#D6B265] tracking-wider">
                      {siteConfig.leadership.founder.initials}
                    </span>
                  )}
                </div>
                <h4 className="text-base font-serif font-bold text-white">
                  {siteConfig.leadership.founder.name}
                </h4>
                <p className="text-[11px] text-[#D6B265] font-medium uppercase tracking-wider mt-0.5 font-nav">
                  {siteConfig.leadership.founder.role}
                </p>
                <p className="text-xs text-[#B5CEC2] mt-2 line-clamp-3">
                  {siteConfig.leadership.founder.shortBio}
                </p>
              </div>

              {/* Card 2: Shobha Advisory Desk */}
              <div className="group bg-[#164D3B] rounded-xl p-6 border border-white/10 flex flex-col items-center text-center hover:border-[#C6A15B]/60 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-2xl">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#D6B265] bg-[#0B2B20] mb-4 relative shadow-lg flex items-center justify-center group-hover:ring-4 group-hover:ring-[#D6B265]/20 transition-all">
                  <span className="font-serif text-2xl font-bold text-[#D6B265] tracking-wider">
                    {siteConfig.leadership.advisoryDesk.initials}
                  </span>
                </div>
                <h4 className="text-base font-serif font-bold text-white">
                  {siteConfig.leadership.advisoryDesk.name}
                </h4>
                <p className="text-[11px] text-[#D6B265] font-medium uppercase tracking-wider mt-0.5 font-nav">
                  {siteConfig.leadership.advisoryDesk.role}
                </p>
                <p className="text-xs text-[#B5CEC2] mt-2 line-clamp-3">
                  {siteConfig.leadership.advisoryDesk.shortBio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CALL TO ACTION CONVERSION BAR - WARM IVORY ACCENT */}
      <section className="py-16 bg-[#EDE8DC] text-[#172B23] border-t border-[#D9D1C0] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#172B23]">
            Ready to Grow Your Wealth or Secure the Right Loan?
          </h2>
          <p className="text-sm sm:text-base text-[#41544B]">
            Share your investment goals or financing requirements with us. Our team will evaluate your financial profile and recommend a tailored roadmap.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 font-nav">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#DFB963] to-[#C6A15B] text-[#132A21] shadow-xl shadow-[#C6A15B]/25 hover:brightness-105 transition-all"
            >
              <span>Connect with an Advisor</span>
              <ArrowRight className="w-4 h-4 text-[#132A21]" />
            </Link>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 text-sm text-[#172B23] hover:text-[#8C6D2B] font-semibold px-6 py-3.5"
            >
              <PhoneCall className="w-4 h-4 text-[#B88728]" />
              <span>Direct Hotline: {siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
