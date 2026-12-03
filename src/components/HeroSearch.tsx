"use client";

import React, { useRef, useState } from "react";
import { Camera, FileText, Search, Sparkles } from "lucide-react";

type SearchTab = "ai" | "products" | "manufacturers" | "worldwide";

interface HeroSearchProps {
  onSearch?: (query: string, tab: SearchTab) => void;
}

export default function HeroSearch({ onSearch }: HeroSearchProps) {
  const [activeTab, setActiveTab] = useState<SearchTab>("products");
  const [query, setQuery] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const placeholderByTab: Record<SearchTab, string> = {
    ai: "Describe what you want to source (e.g., 500 custom logo hoodies under ₹400)...",
    products: "watch",
    manufacturers: "Search verified factories and OEM manufacturers...",
    worldwide: "Search global suppliers across India, Asia & Europe...",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query.trim() || "watch", activeTab);
  };

  return (
    <section className="w-full bg-white pt-6 pb-12 px-4">
      <div className="max-w-[820px] mx-auto">
        {/* Search Mode Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 mb-5 text-[18px] sm:text-[21px] font-bold">
          {/* AI Mode */}
          <button
            type="button"
            onClick={() => setActiveTab("ai")}
            className={`relative pb-1.5 flex items-center gap-1 transition cursor-pointer ${
              activeTab === "ai"
                ? "text-[#FF6A00]"
                : "text-[#222222] hover:text-[#FF6A00]"
            }`}
          >
            <span>AI Mode</span>
            <span className="inline-flex items-center -mt-3 text-[#FF6A00]">
              <Sparkles className="w-4 h-4 fill-[#FF6A00]" />
              <span className="text-[9px] font-extrabold -ml-0.5">AI</span>
            </span>
            {activeTab === "ai" && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-full bg-[#FF6A00]" />
            )}
          </button>

          <span className="text-gray-300 font-light select-none">|</span>

          {/* Products */}
          <button
            type="button"
            onClick={() => setActiveTab("products")}
            className={`relative pb-1.5 transition cursor-pointer ${
              activeTab === "products"
                ? "text-[#FF6A00]"
                : "text-[#222222] hover:text-[#FF6A00]"
            }`}
          >
            Products
            {activeTab === "products" && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-[3px] rounded-full bg-[#FF6A00]" />
            )}
          </button>

          {/* Manufacturers */}
          <button
            type="button"
            onClick={() => setActiveTab("manufacturers")}
            className={`relative pb-1.5 transition cursor-pointer ${
              activeTab === "manufacturers"
                ? "text-[#FF6A00]"
                : "text-[#222222] hover:text-[#FF6A00]"
            }`}
          >
            Manufacturers
            {activeTab === "manufacturers" && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-[3px] rounded-full bg-[#FF6A00]" />
            )}
          </button>

          {/* Worldwide */}
          <button
            type="button"
            onClick={() => setActiveTab("worldwide")}
            className={`relative pb-1.5 transition cursor-pointer ${
              activeTab === "worldwide"
                ? "text-[#FF6A00]"
                : "text-[#222222] hover:text-[#FF6A00]"
            }`}
          >
            Worldwide
            {activeTab === "worldwide" && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-[3px] rounded-full bg-[#FF6A00]" />
            )}
          </button>
        </div>

        {/* Large Rounded Orange-Bordered Search Container */}
        <form
          onSubmit={handleSubmit}
          className="w-full rounded-[20px] border-2 border-[#FF6A00] bg-white px-5 pt-4 pb-3.5 shadow-[0_6px_28px_rgba(255,106,0,0.12)]"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholderByTab[activeTab]}
            className="w-full text-[15px] text-[#222222] placeholder:text-gray-400 outline-none bg-transparent pb-5"
          />

          {uploadedFileName && (
            <div className="mb-3 inline-flex items-center gap-2 text-xs bg-orange-50 text-[#FF6A00] px-3 py-1 rounded-full">
              <span>Attached: {uploadedFileName}</span>
              <button
                type="button"
                onClick={() => setUploadedFileName(null)}
                className="font-bold hover:underline"
              >
                ×
              </button>
            </div>
          )}

          {/* Bottom Bar inside Search Box */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-4 text-[13px] text-[#333333]">
              {/* Hidden file inputs */}
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setUploadedFileName(e.target.files?.[0]?.name || null)
                }
              />
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.csv,.xlsx"
                className="hidden"
                onChange={(e) =>
                  setUploadedFileName(e.target.files?.[0]?.name || null)
                }
              />

              <button
                type="button"
                onClick={() => imageInputRef.current?.click()}
                className="flex items-center gap-1.5 hover:text-[#FF6A00] transition cursor-pointer"
              >
                <Camera className="w-[18px] h-[18px] text-gray-600" />
                <span>Image Search</span>
              </button>

              <span className="text-gray-300">|</span>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 hover:text-[#FF6A00] transition cursor-pointer"
              >
                <FileText className="w-[18px] h-[18px] text-gray-600" />
                <span>Search with File</span>
              </button>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 h-11 px-8 rounded-full bg-gradient-to-r from-[#FF8C1A] to-[#FF5500] hover:brightness-105 text-white font-bold text-[15px] shadow-md transition cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}