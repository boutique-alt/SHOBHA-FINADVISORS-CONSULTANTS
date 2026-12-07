import React from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Official SHOBHA-FINADVISORS Gold 'S' Growth Arrow Logo Mark */}
      <div className="relative flex items-center justify-center shrink-0 w-9 h-9 sm:w-11 sm:h-11">
        <Image
          src="/brand/shobha-mark.png"
          alt={siteConfig.brand.legalName}
          width={48}
          height={48}
          className="w-full h-full object-contain drop-shadow-xs"
          priority
        />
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
