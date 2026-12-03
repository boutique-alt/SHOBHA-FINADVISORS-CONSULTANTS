"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/lib/siteConfig";
import { Phone, Mail, MapPin, Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & Leadership" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0E3B2C]/95 backdrop-blur-md shadow-lg shadow-[#061A13]/20 font-sans">
      {/* 1. Top Contact Utility Bar (Warm Sand/Ivory contrast above Deep Emerald Nav) */}
      <div className="bg-[#EDE8DC] text-[11px] sm:text-xs text-[#172B23] border-b border-[#D6B265]/45 py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex justify-center lg:justify-between items-center font-nav">
          {/* Left contact details */}
          <div className="flex items-center gap-2 sm:gap-6 text-[10.5px] sm:text-[11.5px]">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-1.5 hover:text-[#8F6B1D] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#B88728]" />
              <span className="text-[#172B23] font-semibold">{siteConfig.contact.phoneDisplay}</span>
            </a>
            <span className="text-[#C6BBA4] font-light">|</span>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-1.5 hover:text-[#8F6B1D] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#B88728]" />
              <span className="text-[#172B23] font-semibold">{siteConfig.contact.email}</span>
            </a>
            <span className="hidden md:inline-block text-[#C6BBA4] font-light">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-[#41544B] font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#B88728]" />
              <span>{siteConfig.contact.shortLocation}</span>
            </span>
          </div>

          {/* Right specialty indicator */}
          <div className="hidden lg:flex items-center gap-2 bg-[#0E3B2C] px-3 py-0.5 rounded-full border border-[#D6B265]/40">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D6B265] animate-pulse" />
            <span className="text-[10px] font-bold text-[#FAF6EE] uppercase tracking-wider font-nav">
              {siteConfig.brand.specialtyBadge}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav className="border-b border-[#1D5B47]/70 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-20">
          {/* Left: Brand Shield Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop Center Links with active indicator */}
          <div className="hidden md:flex items-center space-x-10 font-nav">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1.5 text-sm tracking-wide transition-colors ${
                    isActive
                      ? "font-semibold text-[#D6B265]"
                      : "font-medium text-[#E5EFEA] hover:text-[#D6B265]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#D6B265] transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right Action: Gold CTA Button + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-4 font-nav shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-lg text-[10px] sm:text-xs font-bold tracking-wide sm:tracking-wider bg-gradient-to-r from-[#DFB963] via-[#D3A94C] to-[#C59938] hover:brightness-105 hover:-translate-y-0.5 text-[#132A21] shadow-sm transition-all uppercase whitespace-nowrap"
            >
              <span className="sm:hidden">CONSULT</span>
              <span className="hidden sm:inline">BOOK CONSULTATION</span>
              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#132A21] stroke-[2.5]" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 sm:p-1.5 text-white hover:text-[#D6B265] transition-colors md:hidden shrink-0"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 stroke-[2]" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="bg-[#0A2E22] border-t border-[#1D5B47] py-3 px-3 space-y-1.5 font-nav md:hidden">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-[#D6B265] bg-[#124735]/70"
                      : "font-medium text-[#E5EFEA] hover:text-[#D6B265]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
