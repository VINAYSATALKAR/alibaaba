"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag, BadgeCheck } from "lucide-react";
import { HOT_SELLERS_INDIA, RECOMMENDED_PRODUCTS } from "@/data/productsData";

interface HotSellersAndFeedProps {
  onSelectProduct?: (title: string) => void;
}

export default function HotSellersAndFeed({
  onSelectProduct,
}: HotSellersAndFeedProps) {
  const stripRef = useRef<HTMLDivElement>(null);

  const scrollStrip = (direction: "left" | "right") => {
    if (!stripRef.current) return;
    const offset = direction === "left" ? -420 : 420;
    stripRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#F5F5F5] pb-16 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* 1. HOT-SELLERS IN INDIA ORANGE BANNER */}
        <div className="relative rounded-2xl bg-gradient-to-r from-[#FF5400] via-[#FF5E00] to-[#FF6A00] p-5 lg:p-6 overflow-hidden shadow-sm">
          {/* Translucent shopping bag watermark matching screenshot */}
          <ShoppingBag
            className="pointer-events-none absolute left-[16%] top-1/2 -translate-y-1/2 w-48 h-48 text-white/15 -rotate-12"
            strokeWidth={1.5}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-center gap-6">
            {/* Left Copy Column */}
            <div className="lg:w-[270px] shrink-0 text-white px-2">
              <div className="flex items-center gap-2.5">
                {/* India Flag */}
                <svg
                  className="w-6 h-4 rounded-[2px] shadow-xs shrink-0"
                  viewBox="0 0 24 16"
                >
                  <rect width="24" height="5.33" fill="#FF9933" />
                  <rect y="5.33" width="24" height="5.33" fill="#FFFFFF" />
                  <rect y="10.66" width="24" height="5.34" fill="#138808" />
                  <circle
                    cx="12"
                    cy="8"
                    r="1.8"
                    fill="none"
                    stroke="#000080"
                    strokeWidth="0.7"
                  />
                </svg>
                <h2 className="text-[24px] font-extrabold tracking-tight leading-tight">
                  Hot-sellers in India
                </h2>
              </div>

              <ul className="mt-4 space-y-2 text-[13.5px] font-medium text-white/95">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>Local trending with better prices</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>Up to 20% off</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => onSelectProduct?.("Hot-sellers in India")}
                className="mt-6 h-10 px-6 rounded-full bg-white hover:bg-orange-50 text-[#222222] text-sm font-bold shadow-sm transition cursor-pointer"
              >
                Explore now
              </button>
            </div>

            {/* Right Product Strip Carousel */}
            <div className="relative flex-1 min-w-0">
              <div
                ref={stripRef}
                className="flex gap-3.5 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {HOT_SELLERS_INDIA.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct?.(item.title)}
                    className="w-[186px] sm:w-[196px] shrink-0 bg-white rounded-xl p-3 text-left hover:shadow-lg transition group cursor-pointer"
                  >
                    <div className="w-full h-[165px] rounded-lg bg-[#fafafa] overflow-hidden flex items-center justify-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="mt-3">
                      <p className="text-[16px] font-extrabold text-[#222222]">
                        ₹{item.priceInr.toFixed(2)}
                      </p>
                      {item.discountText && (
                        <p className="text-xs font-semibold text-[#FF4D00] mt-0.5">
                          {item.discountText}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Left Scroll Arrow */}
              <button
                type="button"
                onClick={() => scrollStrip("left")}
                aria-label="Scroll hot sellers left"
                className="hidden sm:flex absolute left-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-md items-center justify-center text-gray-700 hover:text-[#FF6A00] transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Right Scroll Arrow */}
              <button
                type="button"
                onClick={() => scrollStrip("right")}
                aria-label="Scroll hot sellers right"
                className="hidden sm:flex absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-md items-center justify-center text-gray-700 hover:text-[#FF6A00] transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. RECOMMENDED 5-COLUMN PRODUCT FEED */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {RECOMMENDED_PRODUCTS.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct?.(product.title)}
              className="bg-white rounded-2xl overflow-hidden text-left shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:shadow-md transition group flex flex-col cursor-pointer"
            >
              <div className="w-full aspect-square bg-[#fafafa] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[13px] text-[#222222] leading-snug line-clamp-2 group-hover:text-[#FF6A00] transition">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-[17px] font-extrabold text-[#111111]">
                    ₹{product.priceInr.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{product.moq}</p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span className="truncate flex items-center gap-1">
                    {product.verified && (
                      <BadgeCheck className="w-3.5 h-3.5 text-[#0070f3] shrink-0" />
                    )}
                    <span className="truncate">{product.supplier}</span>
                  </span>
                  {product.years && (
                    <span className="shrink-0 font-semibold text-gray-600 ml-1">
                      {product.years} yrs
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}