"use client";

import { useState } from "react";
import PromoBanner from "@/components/PromoBanner";
import Header from "@/components/Header";
import HeroSearch from "@/components/HeroSearch";
import WelcomeBento from "@/components/WelcomeBento";
import FloatingDock from "@/components/FloatingDock";

export default function HomePage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      {/* Top 2027 Promotional Strip */}
      <PromoBanner />

      {/* Main Header + Sticky Compact Search + All 4 Mega Menus + Lang/Currency Popover */}
      <Header
        onOpenAuthModal={(mode) =>
          showToast(
            mode === "signin"
              ? "Sign In modal will be wired in Phase 2"
              : "Create Account flow will be wired in Phase 2"
          )
        }
        onTriggerSearch={(q) => showToast(`Searching Alibaaba for: "${q}"`)}
      />

      {/* Hero Search Section (AI Mode / Products / Manufacturers / Worldwide) */}
      <HeroSearch
        onSearch={(q, tab) =>
          showToast(`Searching [${tab.toUpperCase()}] for: "${q}"`)
        }
      />

      {/* Welcome Bar + 4-Column Bento Grid + Carousel */}
      <WelcomeBento />

      {/* Placeholder section so you can scroll and test the Sticky Search Bar */}
      <section className="max-w-[1440px] w-full mx-auto px-4 lg:px-8 pb-24">
        <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white/70 p-12 text-center text-gray-500 text-sm">
          Product Feed, Recommended Grid &amp; Footer will be added right here
          in the next step. Scroll down/up now to test the sticky header search
          bar!
        </div>
      </section>

      {/* Right Floating Dock */}
      <FloatingDock />

      {/* Lightweight Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#222222] text-white text-sm px-5 py-2.5 rounded-full shadow-xl">
          {toastMessage}
        </div>
      )}
    </div>
  );
}