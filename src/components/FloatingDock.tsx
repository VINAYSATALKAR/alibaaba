"use client";

import { useEffect, useState } from "react";
import { MessageSquareText, ScanSearch, ArrowUpToLine } from "lucide-react";

export default function FloatingDock() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 220);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-3 bottom-12 z-30 flex flex-col bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <button
        type="button"
        title="Live Support & Messages"
        onClick={() => alert("Live support chat panel coming in next phase")}
        className="p-3 text-gray-700 hover:text-[#FF6A00] hover:bg-orange-50 transition cursor-pointer"
      >
        <MessageSquareText className="w-5 h-5" />
      </button>

      {showTop && (
        <>
          <button
            type="button"
            title="Visual Search"
            onClick={() => alert("Visual Search modal coming in next phase")}
            className="p-3 text-[#FF6A00] border-t border-gray-100 hover:bg-orange-50 transition cursor-pointer"
          >
            <ScanSearch className="w-5 h-5" />
          </button>

          <button
            type="button"
            title="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-3 text-gray-700 border-t border-gray-100 hover:text-[#FF6A00] hover:bg-orange-50 transition cursor-pointer"
          >
            <ArrowUpToLine className="w-5 h-5" />
          </button>
        </>
      )}
    </div>
  );
}