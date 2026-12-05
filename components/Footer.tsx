import React from "react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/lib/siteConfig";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  const { founder, directors } = siteConfig.leadership;

  return (
    <footer className="bg-[#072118] text-[#D7E6DF] border-t border-[#C5A059]/25 relative overflow-hidden">
      {/* Decorative ambient background blur */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A059]/8 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-xs font-semibold tracking-wide text-[#E9CB87] pt-1">
              {siteConfig.brand.legalName}
            </p>
            <p className="text-sm text-[#B5CEC2] leading-relaxed">
              Backed by 19+ years of global banking expertise across HDFC Bank, Bank of America, and Standard Chartered—delivering Loan Services, Wealth &amp; Asset Management, Consulting, and Professional Trainings.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#DFC688] font-mono tracking-wider">
              <span>INTEGRITY</span> • <span>TRANSPARENCY</span> • <span>GROWTH</span>
            </div>
          </div>

          {/* Col 2: Services / Solutions */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5CEC2]">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0 mt-2" />
                <span>Loan Services (Business, MSME, Home, LAP &amp; More)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0 mt-2" />
                <span>Wealth Management Services</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0 mt-2" />
                <span>Asset Management Services</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0 mt-2" />
                <span>Education &amp; Career Consulting</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0 mt-2" />
                <span>Trainings for Individuals, Students &amp; Corporates</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Board & Leadership */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Board &amp; Leadership
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5CEC2]">
              <li className="border-b border-white/10 pb-2">
                <p className="text-white font-medium">{founder.name}</p>
                <p className="text-xs text-[#D6B265] mt-0.5">
                  {founder.role} | 19+ Yrs Banking Exp
                </p>
              </li>
              {directors.map((dir) => (
                <li
                  key={dir.name}
                  className="flex items-center justify-between border-b border-white/5 pb-1.5 last:border-b-0"
                >
                  <span className="text-white/95 font-medium text-xs sm:text-sm">
                    {dir.name}
                  </span>
                  <span className="text-[11px] text-[#D6B265]">{dir.role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Kolkata Office */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Kolkata Office
            </h3>
            <div className="space-y-3 text-sm text-[#B5CEC2]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                <span>{siteConfig.contact.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="hover:text-[#D6B265] transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <span className="text-white/30">•</span>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D6B265] transition-colors"
                  >
                    {siteConfig.contact.whatsappDisplay} (WhatsApp)
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all hover:text-[#D6B265] transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span className="text-xs">{siteConfig.contact.officeHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#8FAEA0]">
          <p>© 2026 {siteConfig.brand.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-1 text-[11px] text-[#B5CEC2]">
            <span>Made by</span>
            <a
              href="https://www.pixelsolution.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DFC688] hover:text-white transition-colors underline underline-offset-2 font-medium"
            >
              Pixel Solution
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
