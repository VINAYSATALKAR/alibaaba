"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Target,
  Wrench,
  Star,
  Shirt,
  Headphones,
  Home,
  Trophy,
  Footprints,
  Gem,
  Package,
  BadgeDollarSign,
  Boxes,
} from "lucide-react";
import {
  CATEGORIES_DATA,
  PROMO_SLIDES,
  type CategoryGroup,
} from "@/data/navigationData";
import { FREQUENTLY_SEARCHED_ITEMS } from "@/data/productsData";

const ICON_MAP: Record<CategoryGroup["iconName"], React.ReactNode> = {
  Star: <Star className="w-[18px] h-[18px]" />,
  Shirt: <Shirt className="w-[18px] h-[18px]" />,
  Headphones: <Headphones className="w-[18px] h-[18px]" />,
  Home: <Home className="w-[18px] h-[18px]" />,
  Trophy: <Trophy className="w-[18px] h-[18px]" />,
  Footprints: <Footprints className="w-[18px] h-[18px]" />,
  Gem: <Gem className="w-[18px] h-[18px]" />,
  Package: <Package className="w-[18px] h-[18px]" />,
};

export default function WelcomeBento() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [freqStartIdx, setFreqStartIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const currentSlide = PROMO_SLIDES[activeSlide];
  const visibleCount = 3;
  const maxStart = Math.max(0, FREQUENTLY_SEARCHED_ITEMS.length - visibleCount);

  const handlePrevFreq = () => {
    setFreqStartIdx((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNextFreq = () => {
    setFreqStartIdx((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleFreqCards = FREQUENTLY_SEARCHED_ITEMS.slice(
    freqStartIdx,
    freqStartIdx + visibleCount
  );

  return (
    <section className="w-full bg-[#F5F5F5] pt-6 pb-8 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Welcome Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h1 className="text-[20px] sm:text-[22px] font-bold text-[#222222]">
            Welcome to Alibaaba.com
          </h1>

          <div className="flex items-center gap-5 text-[13.5px] font-medium text-[#222222]">
            <a
              href="#rfq"
              className="flex items-center gap-2 hover:text-[#FF6A00] transition"
            >
              <Target className="w-5 h-5 text-[#222222]" />
              <span>Request for Quotation</span>
            </a>
            <span className="text-gray-300">|</span>
            <a
              href="#customization"
              className="flex items-center gap-2 hover:text-[#FF6A00] transition"
            >
              <Wrench className="w-5 h-5 text-[#222222]" />
              <span>Fast customization</span>
            </a>
          </div>
        </div>

        {/* Main Bento Row: Sidebar (3) + 3-Card Frequently Searched Slider (6) + Promo Carousel (3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Col 1: Scrollable Categories Sidebar */}
          <div className="lg:col-span-3 bg-white rounded-2xl p-3 h-[340px] overflow-y-auto alibaaba-scroll shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
            <ul className="space-y-1">
              {CATEGORIES_DATA.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="flex items-center justify-between px-3 py-3 rounded-xl text-[13.5px] font-medium text-[#222222] hover:bg-[#f5f5f5] hover:text-[#FF6A00] transition group"
                  >
                    <span className="flex items-center gap-3 truncate">
                      <span className="text-gray-600 group-hover:text-[#FF6A00]">
                        {ICON_MAP[cat.iconName]}
                      </span>
                      <span className="truncate">{cat.name}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-400 shrink-0 group-hover:translate-x-0.5 transition" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2-4: 3-Card Frequently Searched Slider with < > Arrows */}
          <div className="lg:col-span-6 relative group/slider">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 h-full">
              {visibleFreqCards.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="bg-white rounded-2xl p-4 h-[340px] flex flex-col justify-between shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:shadow-md transition group"
                >
                  <div>
                    <h2 className="text-[16px] font-bold text-[#222222] leading-snug">
                      Frequently searched
                    </h2>
                    <p className="text-[13.5px] font-semibold text-[#333333] mt-0.5 truncate">
                      {item.title}
                    </p>
                  </div>
                  <div className="w-full h-[215px] rounded-xl bg-[#fafafa] flex items-center justify-center overflow-hidden p-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                    />
                  </div>
                </a>
              ))}
            </div>

            {/* Left Arrow */}
            <button
              type="button"
              onClick={handlePrevFreq}
              aria-label="Previous frequently searched"
              className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-gray-200 shadow-md items-center justify-center text-gray-700 hover:text-[#FF6A00] transition cursor-pointer z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={handleNextFreq}
              aria-label="Next frequently searched"
              className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-gray-200 shadow-md items-center justify-center text-gray-700 hover:text-[#FF6A00] transition cursor-pointer z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Col 5: Promotional Carousel Banner */}
          <div
            className={`lg:col-span-3 relative rounded-2xl h-[340px] overflow-hidden p-5 flex flex-col justify-between bg-gradient-to-br ${currentSlide.bgClass} shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition-all duration-500`}
          >
            <div className="relative z-10 text-center">
              <h2
                className={`text-[20px] font-black tracking-tight leading-tight uppercase ${currentSlide.textClass}`}
              >
                {currentSlide.title}
              </h2>
              <div
                className={`mt-2 flex items-center justify-center gap-3 text-[11px] font-semibold ${currentSlide.textClass} opacity-90`}
              >
                <span className="inline-flex items-center gap-1">
                  <Boxes className="w-3.5 h-3.5" />
                  {currentSlide.subItems[0]}
                </span>
                <span className="inline-flex items-center gap-1">
                  <BadgeDollarSign className="w-3.5 h-3.5" />
                  {currentSlide.subItems[1]}
                </span>
              </div>
            </div>

            <div className="relative z-10 my-2 flex justify-center">
              <div className="w-36 h-32 rounded-xl overflow-hidden shadow-lg bg-white/85 p-1.5">
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-3">
              <button
                type="button"
                className={`px-7 py-2 rounded-full text-sm font-bold shadow-md transition cursor-pointer ${currentSlide.ctaClass}`}
              >
                {currentSlide.cta}
              </button>

              <div className="flex items-center gap-1.5">
                {PROMO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeSlide
                        ? "w-5 bg-[#222222]"
                        : "w-1.5 bg-black/25 hover:bg-black/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section Divider: Recommended for your business */}
        <div className="mt-9 flex items-center justify-center gap-4 text-sm text-gray-500 font-medium">
          <span className="h-px w-14 bg-gray-300" />
          <span>Recommended for your business</span>
          <span className="h-px w-14 bg-gray-300" />
        </div>
      </div>
    </section>
  );
}