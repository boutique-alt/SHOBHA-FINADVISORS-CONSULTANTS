import React from "react";
import { siteConfig } from "@/lib/siteConfig";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Gold Shield Emblem with 'S' Monogram */}
      <div className="relative flex items-center justify-center shrink-0 w-9 h-11 sm:w-10 sm:h-12">
        <svg viewBox="0 0 100 120" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Shield Frame in Gold with Deep Emerald fill */}
          <path
            d="M50 4 L88 22 V64 C88 92 50 114 50 114 C50 114 12 92 12 64 V22 Z"
            stroke="#D6B265"
            strokeWidth="5"
            fill="#0E3B2C"
          />
          {/* Inner Shield Accent */}
          <path
            d="M50 14 L80 28 V62 C80 84 50 102 50 102 C50 102 20 84 20 62 V28 Z"
            stroke="#D6B265"
            strokeWidth="1.5"
            opacity="0.45"
          />
          {/* Stylized 'S' inside shield for SHOBHA */}
          <path
            d="M62 40 C62 34 56 30 48 30 C38 30 34 36 34 43 C34 54 62 50 62 67 C62 76 54 82 44 82 C34 82 28 75 28 68 M28 68 L36 68 M62 40 L54 40"
            stroke="#D6B265"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <span
          className={`font-serif font-bold text-base sm:text-xl tracking-wider leading-none ${
            variant === "light" ? "text-white" : "text-[#172B23]"
          }`}
        >
          {siteConfig.brand.shortName}
        </span>
        <span className="text-[7px] sm:text-[9px] font-nav font-medium uppercase tracking-[0.11em] sm:tracking-[0.18em] text-[#D6B265] mt-1 leading-none whitespace-nowrap">
          {siteConfig.brand.subTitle}
        </span>
      </div>
    </div>
  );
}
