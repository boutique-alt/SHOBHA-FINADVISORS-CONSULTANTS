"use client";

import React, { useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    requirementType: "Mutual Funds & SIP Planning",
    amountRange: "₹10 Lakhs - ₹25 Lakhs",
    clientCategory: "Individual / Salaried Investor",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const messageLines = [
      `*New Financial Inquiry - ${siteConfig.brand.legalName}*`,
      `---------------------------------------`,
      `👤 *Name:* ${formData.fullName}`,
      formData.companyName ? `🏢 *Company / Profession:* ${formData.companyName}` : null,
      `📞 *Phone (WhatsApp):* ${formData.phone}`,
      `✉️ *Email:* ${formData.email}`,
      `💼 *Primary Requirement:* ${formData.requirementType}`,
      `💰 *Estimated Investment / Loan:* ${formData.amountRange}`,
      `🧭 *Client Profile:* ${formData.clientCategory}`,
      formData.message ? `📝 *Goals / Notes:* ${formData.message}` : null,
      `---------------------------------------`,
      `_Sent via ${siteConfig.brand.shortName} Finadvisors consultation form_`,
    ]
      .filter(Boolean)
      .join("\n");

    const encodedMessage = encodeURIComponent(messageLines);
    const generatedUrl = `https://api.whatsapp.com/send?phone=${siteConfig.contact.whatsappNumber}&text=${encodedMessage}`;

    setWaUrl(generatedUrl);
    setSubmitted(true);

    if (typeof window !== "undefined") {
      window.open(generatedUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="bg-[#FAF6EE] text-[#172B23] min-h-screen">
      {/* HERO / HEADER SECTION */}
      <section className="relative pt-12 pb-14 md:pt-20 md:pb-20 bg-gradient-to-b from-[#F7F1E5] via-[#FAF6EE] to-[#FAF6EE] border-b border-[#E8DFCE] overflow-hidden">
        {/* Soft Golden Ambient Orbs & Arcs */}
        <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#D6B265]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-10 left-10 w-96 h-48 border-t border-[#D6B265]/25 rounded-tl-[120px] pointer-events-none hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#D6B265]/40 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8F6B1D] shadow-sm mb-5">
            <Mail className="w-3.5 h-3.5 text-[#B88728]" />
            <span>Confidential Financial Consultation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#172B23] tracking-normal max-w-4xl mx-auto leading-[1.3] sm:leading-[1.26]">
            Plan Your Investments &amp; Loans with{" "}
            <span className="text-[#B88728]">Trusted Advisors</span>
          </h1>

          <div className="w-14 h-[2px] bg-[#D6B265] mx-auto mt-5 mb-5 rounded-full" />

          <p className="text-sm sm:text-base text-[#41544B] max-w-2xl mx-auto leading-relaxed">
            Whether you want to start a disciplined SIP portfolio, optimize your existing investments, or secure a business, home, or property loan, our advisory desk is ready to assist.
          </p>
        </div>
      </section>

      {/* MAIN TWO-COLUMN CONTACT & FORM SECTION */}
      <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: CONTACT DETAILS & CREDIBILITY */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#B88728] font-bold">
                Direct Touchpoints
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#172B23] mt-1">
                Advisory Headquarters
              </h2>
              <p className="text-xs sm:text-sm text-[#586C62] mt-2 leading-relaxed">
                Reach out directly to {siteConfig.leadership.founder.name} and the {siteConfig.brand.shortName} Finadvisors desk for personalized investment and loan guidance.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-3.5">
              {/* Address Card */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#E8DFCE] shadow-sm hover:border-[#D6B265]/60 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF6EE] border border-[#D6B265]/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#B88728]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#172B23]">Registered Office</h3>
                    <p className="text-xs text-[#586C62] mt-1 leading-relaxed">
                      {siteConfig.contact.fullAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#E8DFCE] shadow-sm hover:border-[#D6B265]/60 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF6EE] border border-[#D6B265]/40 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#B88728]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#172B23]">Direct Phone &amp; WhatsApp</h3>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-sm font-bold text-[#B88728] hover:text-[#8F6B1D] hover:underline mt-1 block"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <p className="text-[11px] text-[#586C62] mt-0.5">
                      {siteConfig.contact.officeHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#E8DFCE] shadow-sm hover:border-[#D6B265]/60 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF6EE] border border-[#D6B265]/40 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#B88728]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#172B23]">Advisory Desk Email</h3>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-sm font-bold text-[#B88728] hover:text-[#8F6B1D] hover:underline mt-1 block break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                    <p className="text-[11px] text-[#586C62] mt-0.5">
                      Prompt response within 24 business hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Confidentiality Guarantee */}
            <div className="p-5 rounded-xl bg-[#F4EFE6] border border-[#D6B265]/35 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8F6B1D] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#B88728]" />
                <span>Client Confidentiality Policy</span>
              </div>
              <p className="text-xs text-[#586C62] leading-relaxed">
                All personal financial statements, portfolio details, and loan applications shared with {siteConfig.brand.legalName} are handled with strict privacy and professional discretion.
              </p>
            </div>

            {/* Quick Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-white/90 p-3.5 rounded-lg border border-[#E8DFCE] text-center">
                <p className="text-xl font-serif font-bold text-[#172B23]">Wealth</p>
                <p className="text-[11px] text-[#586C62] mt-0.5">Mutual Funds &amp; Portfolios</p>
              </div>
              <div className="bg-white/90 p-3.5 rounded-lg border border-[#E8DFCE] text-center">
                <p className="text-xl font-serif font-bold text-[#B88728]">Credit</p>
                <p className="text-[11px] text-[#586C62] mt-0.5">Business, Home &amp; LAP Loans</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ASSESSMENT INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-9 border border-[#D6B265]/40 shadow-xl shadow-[#0E3B2C]/8 relative">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#172B23]">
                    Opening WhatsApp with Your Details
                  </h3>
                  <p className="text-sm text-[#586C62] max-w-md mx-auto leading-relaxed">
                    Thank you,{" "}
                    <span className="text-[#172B23] font-semibold">
                      {formData.fullName}
                    </span>
                    . Your advisory inquiry has been formatted for WhatsApp so our team can assist you right away.
                  </p>

                  {waUrl && (
                    <div className="pt-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0E3B2C] hover:bg-[#164D3B] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#0E3B2C]/25 transition-all"
                      >
                        <span>Click to Open WhatsApp Chat</span>
                        <ExternalLink className="w-4 h-4 text-[#D6B265]" />
                      </a>
                    </div>
                  )}

                  <div className="pt-3">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#172B23] text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0E3B2C] transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#E8DFCE] pb-4">
                    <div className="inline-block text-[11px] font-bold uppercase tracking-[0.15em] text-[#B88728] mb-1">
                      Priority Consultation
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#172B23]">
                      Investment &amp; Loan Consultation Form
                    </h3>
                    <p className="text-xs text-[#586C62] mt-1">
                      Share your goals below to schedule a confidential discussion with our advisory desk.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="e.g. Anirban Chatterjee"
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#172B23] placeholder-[#8A9891] outline-none transition-all shadow-inner"
                      />
                    </div>

                    {/* Company / Profession */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                        Company / Profession
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        placeholder="e.g. Business Owner / Salaried"
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#172B23] placeholder-[#8A9891] outline-none transition-all shadow-inner"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                        Contact Number (WhatsApp) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="e.g. +91 98XXX XXXXX"
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#172B23] placeholder-[#8A9891] outline-none transition-all shadow-inner"
                      />
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. name@example.com"
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#172B23] placeholder-[#8A9891] outline-none transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Requirement Type */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                        Primary Requirement <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.requirementType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            requirementType: e.target.value,
                          })
                        }
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#172B23] outline-none transition-all"
                      >
                        <option value="Mutual Funds & SIP Planning">
                          Mutual Funds &amp; SIP Planning
                        </option>
                        <option value="Portfolio & Fixed Income Advisory">
                          Portfolio &amp; Fixed Income Advisory
                        </option>
                        <option value="Business / MSME Loan">
                          Business &amp; MSME Loan
                        </option>
                        <option value="Home Loan / Loan Against Property">
                          Home Loan &amp; Loan Against Property (LAP)
                        </option>
                        <option value="Tax-Saving & Retirement Planning">
                          Tax-Saving &amp; Retirement Planning
                        </option>
                        <option value="Personal Loan / Credit Structuring">
                          Personal Loan / Credit Structuring
                        </option>
                        <option value="General Financial Consultation">
                          General Financial Consultation
                        </option>
                      </select>
                    </div>

                    {/* Estimated Amount */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                        Estimated Investment / Loan Amount <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.amountRange}
                        onChange={(e) =>
                          setFormData({ ...formData, amountRange: e.target.value })
                        }
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#172B23] outline-none transition-all"
                      >
                        <option value="Under ₹10 Lakhs">Under ₹10 Lakhs</option>
                        <option value="₹10 Lakhs - ₹25 Lakhs">₹10 Lakhs - ₹25 Lakhs</option>
                        <option value="₹25 Lakhs - ₹1 Crore">₹25 Lakhs - ₹1 Crore</option>
                        <option value="₹1 Crore - ₹5 Crores">₹1 Crore - ₹5 Crores</option>
                        <option value="₹5 Crores+">₹5 Crores+</option>
                      </select>
                    </div>
                  </div>

                  {/* Client Category */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                      Client Profile
                    </label>
                    <select
                      value={formData.clientCategory}
                      onChange={(e) =>
                        setFormData({ ...formData, clientCategory: e.target.value })
                      }
                      className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#172B23] outline-none transition-all"
                    >
                      <option value="Individual / Salaried Investor">
                        Individual / Salaried Investor
                      </option>
                      <option value="Self-Employed / Professional">
                        Self-Employed / Independent Professional
                      </option>
                      <option value="MSME / Business Enterprise">
                        MSME / Corporate Business Enterprise
                      </option>
                      <option value="Family Wealth / Retirement Goal">
                        Family Wealth / Long-Term Retirement Goal
                      </option>
                    </select>
                  </div>

                  {/* Brief Message */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#31463D] mb-1.5">
                      Brief Goals &amp; Requirement Details
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share your investment horizon, preferred SIP/lump-sum plan, or loan purpose (business expansion, home purchase, working capital, etc.)."
                      className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:ring-2 focus:ring-[#D6B265]/25 focus:bg-white rounded-lg p-3 text-sm text-[#172B23] placeholder-[#8A9891] outline-none transition-all shadow-inner"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#DFB258] via-[#CF9D38] to-[#BC8622] text-[#132A21] hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.99] shadow-lg shadow-[#CF9D38]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request Confidential Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-[#586C62] pt-1">
                    <Clock className="w-3.5 h-3.5 text-[#B88728]" />
                    <span>All inquiries are reviewed directly by our senior advisory desk.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* EMBEDDED MAP SECTION */}
      <section className="border-t border-[#E8DFCE] bg-[#F7F1E5] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#172B23]">
                Our Advisory Location
              </h3>
              <p className="text-xs text-[#586C62] mt-0.5">
                {siteConfig.contact.fullAddress}
              </p>
            </div>
            <a
              href={siteConfig.contact.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#8F6B1D] hover:text-[#6E4F0D] hover:underline flex items-center gap-1.5"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-full h-80 rounded-2xl overflow-hidden border border-[#D6B265]/40 shadow-md relative bg-[#F4EFE6]">
            <iframe
              title={`${siteConfig.brand.legalName} Location`}
              src={siteConfig.contact.mapsEmbedUrl}
              className="w-full h-full border-0 filter contrast-105 opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
