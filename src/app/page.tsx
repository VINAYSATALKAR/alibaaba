"use client";

import { useState } from "react";
import PromoBanner from "@/components/PromoBanner";
import Header from "@/components/Header";
import HeroSearch from "@/components/HeroSearch";
import WelcomeBento from "@/components/WelcomeBento";
import HotSellersAndFeed from "@/components/HotSellersAndFeed";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";

export default function HomePage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      <PromoBanner />

      <Header
        onTriggerSearch={(q) => showToast(`Searching Alibaaba for: "${q}"`)}
      />

      <HeroSearch
        onSearch={(q, tab) =>
          showToast(`Searching [${tab.toUpperCase()}] for: "${q}"`)
        }
      />

      <WelcomeBento />

      <HotSellersAndFeed
        onSelectProduct={(title) =>
          showToast(`Opening product page for: ${title}`)
        }
      />

      <Footer />

      <FloatingDock />

      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#222222] text-white text-sm px-5 py-2.5 rounded-full shadow-xl">
          {toastMessage}
        </div>
      )}
    </div>
  );
}