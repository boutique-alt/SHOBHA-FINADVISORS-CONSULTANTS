import React from "react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/lib/siteConfig";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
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
              Trusted financial consultancy delivering strategic investment planning, mutual fund wealth advisory, and tailored business &amp; personal loan solutions across India.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#DFC688] font-mono tracking-wider">
              <span>INVEST</span> • <span>PROTECT</span> • <span>GROW</span>
            </div>
          </div>

          {/* Col 2: Services / Solutions */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Advisory Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5CEC2]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0" />
                <span>Mutual Funds &amp; SIP Planning</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0" />
                <span>Portfolio &amp; Fixed Income Strategy</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0" />
                <span>Business &amp; MSME Loans</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0" />
                <span>Home Loan &amp; Loan Against Property</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0" />
                <span>Tax-Saving &amp; Retirement Planning</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/70 shrink-0" />
                <span>Financial &amp; Credit Structuring</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Leadership & Governance */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Leadership
            </h3>
            <ul className="space-y-3.5 text-sm text-[#B5CEC2]">
              <li className="border-b border-white/10 pb-2.5">
                <p className="text-white font-medium">{siteConfig.leadership.founder.name}</p>
                <p className="text-xs text-[#D6B265] mt-0.5">
                  {siteConfig.leadership.founder.role} | {siteConfig.leadership.founder.badge}
                </p>
              </li>
              <li>
                <p className="text-white font-medium">{siteConfig.leadership.advisoryDesk.name}</p>
                <p className="text-xs text-[#D6B265] mt-0.5">
                  {siteConfig.leadership.advisoryDesk.role}
                </p>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate Office */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Advisory Office
            </h3>
            <div className="space-y-3 text-sm text-[#B5CEC2]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                <span>{siteConfig.contact.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="break-all">{siteConfig.contact.email}</span>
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
