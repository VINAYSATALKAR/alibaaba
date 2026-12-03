"use client";

import { ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <div className="relative w-full h-11 overflow-hidden bg-gradient-to-r from-[#8f0029] via-[#b80c3a] to-[#a60833] text-white flex items-center justify-center">
      {/* Diagonal pink accent on the right side matching screenshot */}
      <div
        className="hidden md:block absolute right-0 top-0 h-full w-[26%] bg-gradient-to-r from-[#ff9db0] to-[#ff7d97]"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 flex items-center justify-center">
        <p className="text-xs sm:text-sm font-medium tracking-wide text-center">
          Get ready for 2027: up to{" "}
          <span className="font-bold text-[#ffd39e]">20% off</span> 5M+ picks
        </p>

        <a
          href="#deals"
          className="hidden md:flex items-center gap-1.5 absolute right-12 text-xs font-semibold text-[#2b0912] hover:opacity-80 transition"
        >
          <span className="underline underline-offset-2">Get now</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}