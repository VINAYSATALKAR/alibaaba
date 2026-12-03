"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  FileText,
  Globe,
  ShoppingCart,
  User,
  List,
  ArrowRight,
  Flame,
  TrendingUp,
  Star,
  Shirt,
  Headphones,
  Home,
  Trophy,
  Footprints,
  Gem,
  Package,
  Search,
  Sparkles,
  Check,
  QrCode,
  Smartphone,
} from "lucide-react";
import {
  ABOUT_CARDS,
  CATEGORIES_DATA,
  HELP_CENTER_ITEMS,
  SEARCH_PLACEHOLDERS,
  type CategoryGroup,
} from "@/data/navigationData";

type MegaMenuType = "categories" | "about" | "help" | "accio" | null;

const ICON_MAP: Record<CategoryGroup["iconName"], React.ReactNode> = {
  Star: <Star className="w-4 h-4" />,
  Shirt: <Shirt className="w-4 h-4" />,
  Headphones: <Headphones className="w-4 h-4" />,
  Home: <Home className="w-4 h-4" />,
  Trophy: <Trophy className="w-4 h-4" />,
  Footprints: <Footprints className="w-4 h-4" />,
  Gem: <Gem className="w-4 h-4" />,
  Package: <Package className="w-4 h-4" />,
};

interface HeaderProps {
  onOpenAuthModal?: (mode: "signin" | "signup") => void;
  onTriggerSearch?: (query: string) => void;
}

export default function Header({
  onOpenAuthModal,
  onTriggerSearch,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuType>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    CATEGORIES_DATA[0].id
  );

  // Language & Currency Popover state
  const [langPopoverOpen, setLangPopoverOpen] = useState(false);
  const [language, setLanguage] = useState("English");
  const [currency, setCurrency] = useState("INR - Indian Rupee");
  const [tempLang, setTempLang] = useState("English");
  const [tempCurrency, setTempCurrency] = useState("INR - Indian Rupee");

  // Sticky Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const langRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Detect scroll past Hero Search bar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 240);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cycle search placeholder like Alibaba
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Close language popover on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangPopoverOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openMenu = (menu: MegaMenuType) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setLangPopoverOpen(false);
    setActiveMegaMenu(menu);
  };

  const scheduleCloseMenu = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 150);
  };

  const cancelCloseMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
  };

  const handleSaveLangCurrency = () => {
    setLanguage(tempLang);
    setCurrency(tempCurrency);
    setLangPopoverOpen(false);
  };

  const currencyCode = currency.split(" - ")[0];
  const activeCategory =
    CATEGORIES_DATA.find((c) => c.id === activeCategoryId) || CATEGORIES_DATA[0];

  const handleStickySearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim() || SEARCH_PLACEHOLDERS[placeholderIndex];
    onTriggerSearch?.(q);
  };

  return (
    <>
      {/* Dimmed Backdrop when a Mega Menu is open */}
      {activeMegaMenu && (
        <div
          className="fixed inset-0 bg-black/40 z-30 transition-opacity"
          onClick={() => setActiveMegaMenu(null)}
        />
      )}

      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow ${
          isScrolled || activeMegaMenu
            ? "shadow-sm border-b border-gray-200"
            : ""
        }`}
        onMouseLeave={scheduleCloseMenu}
      >
        {/* Top Header Row */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-[68px] flex items-center justify-between gap-4">
          {/* Logo: Alibaaba.com */}
          <a
            href="#"
            className="flex items-center gap-1.5 shrink-0 select-none group"
          >
            {/* Stylized orange mark */}
            <svg
              viewBox="0 0 36 28"
              className="w-8 h-7 text-[#FF6A00] fill-current"
              aria-hidden="true"
            >
              <path d="M18.2 3.2c-6.8 0-12.6 4.4-14.4 10.6-.4 1.4.4 2.8 1.8 3.2 1.3.4 2.7-.3 3.1-1.6 1.2-4.2 5-7.2 9.5-7.2 4.6 0 8.5 3.1 9.6 7.4H13.5c-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5h17.2c1.4 0 2.5-1.1 2.5-2.5 0-8.2-6.7-14.9-15-14.9z" />
              <circle cx="10.5" cy="21" r="2.6" />
            </svg>
            <span className="text-[23px] font-extrabold tracking-tight text-[#FF6A00]">
              Alibaaba<span className="font-bold">.com</span>
            </span>
          </a>

          {/* Compact Search Bar — appears ONLY when scrolled down */}
          {isScrolled && (
            <form
              onSubmit={handleStickySearchSubmit}
              className="hidden md:flex flex-1 max-w-[540px] items-center h-[42px] rounded-full border border-[#FF6A00] bg-white pl-4 pr-1 shadow-xs"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={SEARCH_PLACEHOLDERS[placeholderIndex]}
                className="flex-1 bg-transparent text-sm text-[#222222] placeholder:text-gray-400 outline-none"
              />
              <button
                type="button"
                title="Image Search"
                onClick={() => alert("Image Search modal ready for Phase 2")}
                className="p-2 text-gray-600 hover:text-[#FF6A00] transition"
              >
                <Camera className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                title="Search with File"
                onClick={() => alert("Search with File ready for Phase 2")}
                className="p-2 text-gray-600 hover:text-[#FF6A00] transition mr-1"
              >
                <FileText className="w-[18px] h-[18px]" />
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 h-[34px] px-5 rounded-full bg-gradient-to-r from-[#FF8000] to-[#FF5500] text-white text-sm font-semibold hover:brightness-105 transition cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </form>
          )}

          {/* Right Utility Actions */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0 text-[13px] text-[#222222]">
            {/* Deliver to IN */}
            <button
              type="button"
              className="hidden sm:flex flex-col items-start leading-tight hover:text-[#FF6A00] transition cursor-pointer"
            >
              <span className="text-[11px] text-gray-500">Deliver to:</span>
              <span className="flex items-center gap-1.5 font-semibold text-xs mt-0.5">
                {/* India Flag SVG */}
                <svg className="w-4 h-3 rounded-[2px] border border-gray-200" viewBox="0 0 24 16">
                  <rect width="24" height="5.33" fill="#FF9933" />
                  <rect y="5.33" width="24" height="5.33" fill="#FFFFFF" />
                  <rect y="10.66" width="24" height="5.34" fill="#138808" />
                  <circle cx="12" cy="8" r="1.8" fill="none" stroke="#000080" strokeWidth="0.7" />
                </svg>
                IN
              </span>
            </button>

            {/* Language & Currency Popover Trigger */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => {
                  setActiveMegaMenu(null);
                  setTempLang(language);
                  setTempCurrency(currency);
                  setLangPopoverOpen((prev) => !prev);
                }}
                className="flex items-center gap-1.5 hover:text-[#FF6A00] transition py-1 cursor-pointer"
              >
                <Globe className="w-[18px] h-[18px] text-gray-700" />
                <span className="hidden xl:inline font-medium">
                  {language}-{currencyCode}
                </span>
              </button>

              {/* Language & Currency Popover (Screenshot 5) */}
              {langPopoverOpen && (
                <div className="absolute right-0 top-full mt-3 w-[340px] bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 z-50">
                  <div className="absolute -top-2 right-12 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45" />
                  <h3 className="text-[15px] font-bold text-[#222222]">
                    Set language and currency
                  </h3>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                    Select your preferred language and currency. You can update
                    the settings at any time.
                  </p>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Language
                      </label>
                      <select
                        value={tempLang}
                        onChange={(e) => setTempLang(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-[#222222] bg-white focus:border-[#FF6A00] outline-none"
                      >
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Marathi">Marathi</option>
                        <option value="Spanish">Spanish</option>
                        <option value="French">French</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1.5">
                        Currency
                      </label>
                      <select
                        value={tempCurrency}
                        onChange={(e) => setTempCurrency(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-[#222222] bg-white focus:border-[#FF6A00] outline-none"
                      >
                        <option value="INR - Indian Rupee">
                          INR - Indian Rupee
                        </option>
                        <option value="USD - US Dollar">USD - US Dollar</option>
                        <option value="EUR - Euro">EUR - Euro</option>
                        <option value="GBP - British Pound">
                          GBP - British Pound
                        </option>
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveLangCurrency}
                      className="w-full h-10 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-sm transition cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Cart */}
            <button
              type="button"
              aria-label="Shopping Cart"
              className="relative hover:text-[#FF6A00] transition cursor-pointer"
            >
              <ShoppingCart className="w-[19px] h-[19px]" />
            </button>

            {/* Sign in */}
            <button
              type="button"
              onClick={() => onOpenAuthModal?.("signin")}
              className="flex items-center gap-1.5 hover:text-[#FF6A00] transition cursor-pointer"
            >
              <User className="w-[18px] h-[18px]" />
              <span className="hidden sm:inline font-medium">Sign in</span>
            </button>

            {/* Create account pill */}
            <button
              type="button"
              onClick={() => onOpenAuthModal?.("signup")}
              className="h-9 px-5 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-[13px] transition cursor-pointer"
            >
              Create account
            </button>
          </div>
        </div>

        {/* Sub-Navigation Bar */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-10 flex items-center justify-between text-[13px] text-[#333333] overflow-x-auto">
          {/* Left sub-nav */}
          <nav className="flex items-center gap-6 shrink-0 h-full">
            <button
              type="button"
              onMouseEnter={() => openMenu("categories")}
              onClick={() =>
                setActiveMegaMenu(
                  activeMegaMenu === "categories" ? null : "categories"
                )
              }
              className={`flex items-center gap-1.5 h-full border-b-2 transition cursor-pointer ${
                activeMegaMenu === "categories"
                  ? "border-[#222222] font-semibold text-black"
                  : "border-transparent hover:text-[#FF6A00]"
              }`}
            >
              <List className="w-4 h-4" />
              <span>All categories</span>
            </button>
            <a
              href="#verified"
              className="hover:text-[#FF6A00] transition whitespace-nowrap"
            >
              Verified manufacturers
            </a>
            <a
              href="#dropshipping"
              className="hover:text-[#FF6A00] transition whitespace-nowrap"
            >
              Dropshipping
            </a>
          </nav>

          {/* Right sub-nav */}
          <nav className="hidden md:flex items-center gap-6 shrink-0 h-full">
            <button
              type="button"
              onMouseEnter={() => openMenu("about")}
              className={`h-full border-b-2 transition cursor-pointer ${
                activeMegaMenu === "about"
                  ? "border-[#222222] font-semibold text-black"
                  : "border-transparent hover:text-[#FF6A00]"
              }`}
            >
              About Alibaaba.com
            </button>
            <button
              type="button"
              onMouseEnter={() => openMenu("help")}
              className={`h-full border-b-2 transition cursor-pointer ${
                activeMegaMenu === "help"
                  ? "border-[#222222] font-semibold text-black"
                  : "border-transparent hover:text-[#FF6A00]"
              }`}
            >
              Help Center
            </button>
            <button
              type="button"
              onMouseEnter={() => openMenu("accio")}
              className={`h-full border-b-2 transition cursor-pointer ${
                activeMegaMenu === "accio"
                  ? "border-[#222222] font-semibold text-black"
                  : "border-transparent hover:text-[#FF6A00]"
              }`}
            >
              Accio Work
            </button>
            <a
              href="#sell"
              className="hover:text-[#FF6A00] transition whitespace-nowrap"
            >
              Sell on Alibaaba.com
            </a>
          </nav>
        </div>

        {/* ============================================================
            MEGA MENUS (Screenshots 3, 4, 6, 7)
           ============================================================ */}
        {activeMegaMenu && (
          <div
            onMouseEnter={cancelCloseMenu}
            onMouseLeave={scheduleCloseMenu}
            className="absolute left-0 top-full w-full bg-white border-t border-gray-200 shadow-2xl z-50"
          >
            {/* 1. ALL CATEGORIES MEGA MENU (Screenshot 3) */}
            {activeMegaMenu === "categories" && (
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 flex gap-6 h-[420px]">
                {/* Left Vertical Scrollable List */}
                <div className="w-[270px] shrink-0 overflow-y-auto alibaaba-scroll pr-2 border-r border-gray-100">
                  {CATEGORIES_DATA.map((cat) => {
                    const isActive = cat.id === activeCategoryId;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onMouseEnter={() => setActiveCategoryId(cat.id)}
                        onClick={() => setActiveCategoryId(cat.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left text-[13.5px] transition cursor-pointer border-l-[3px] ${
                          isActive
                            ? "bg-[#f5f5f5] border-[#222222] font-semibold text-[#111111]"
                            : "border-transparent text-[#333333] hover:bg-gray-50"
                        }`}
                      >
                        <span className="text-gray-600">
                          {ICON_MAP[cat.iconName]}
                        </span>
                        <span className="truncate">{cat.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Circular Product Grid */}
                <div className="flex-1 overflow-y-auto alibaaba-scroll px-2">
                  <h3 className="text-[17px] font-bold text-[#222222] mb-5">
                    {activeCategory.name}
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-y-6 gap-x-4">
                    {activeCategory.items.map((item) => (
                      <a
                        key={item.name}
                        href={`#category-${item.name
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        onClick={() => setActiveMegaMenu(null)}
                        className="group flex flex-col items-center text-center"
                      >
                        <div className="relative w-24 h-24 rounded-full bg-[#f5f5f5] overflow-hidden flex items-center justify-center group-hover:ring-2 group-hover:ring-[#FF6A00] transition">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          {item.badge === "hot" && (
                            <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center">
                              <Flame className="w-3.5 h-3.5 text-[#ff4d2e] fill-[#ff4d2e]" />
                            </span>
                          )}
                          {item.badge === "trend" && (
                            <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center">
                              <TrendingUp className="w-3.5 h-3.5 text-[#0070f3]" />
                            </span>
                          )}
                        </div>
                        <span className="mt-2.5 text-xs text-[#333333] group-hover:text-[#FF6A00] font-medium">
                          {item.name}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. ABOUT ALIBAABA.COM MEGA MENU (Screenshot 4) */}
            {activeMegaMenu === "about" && (
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {ABOUT_CARDS.map((card) => (
                    <a
                      key={card.title}
                      href="#about"
                      className="group block rounded-xl overflow-hidden"
                    >
                      <div className="h-[115px] rounded-xl overflow-hidden bg-gray-100">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <h4 className="mt-3 text-sm font-bold text-[#222222] group-hover:text-[#FF6A00]">
                        {card.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">
                        {card.description}
                      </p>
                    </a>
                  ))}
                </div>

                {/* Right Column: Get the App */}
                <div className="lg:col-span-4 lg:border-l lg:border-gray-200 lg:pl-8 flex flex-col justify-center">
                  <h4 className="text-[15px] font-bold text-[#222222]">
                    Get the Alibaaba.com app
                  </h4>
                  <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">
                    Find products, communicate with suppliers, and manage and
                    pay for your orders with the Alibaaba.com app anytime,
                    anywhere.
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="w-20 h-20 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0">
                      <QrCode className="w-14 h-14 text-[#222222]" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        className="flex items-center gap-2 bg-black text-white px-3.5 py-2 rounded-md text-xs font-semibold hover:opacity-90 cursor-pointer"
                      >
                        <Smartphone className="w-4 h-4 text-[#34a853]" />
                        <span>Google Play</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-2 bg-black text-white px-3.5 py-2 rounded-md text-xs font-semibold hover:opacity-90 cursor-pointer"
                      >
                        <Smartphone className="w-4 h-4 text-white" />
                        <span>App Store</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. HELP CENTER MEGA MENU (Screenshot 6) */}
            {activeMegaMenu === "help" && (
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {HELP_CENTER_ITEMS.map((label) => (
                    <a
                      key={label}
                      href="#help"
                      className="flex items-center justify-between px-5 py-4 rounded-xl bg-[#f7f7f7] hover:bg-[#eeeeee] text-sm font-semibold text-[#222222] transition group"
                    >
                      <span>{label}</span>
                      <ArrowRight className="w-4 h-4 text-gray-600 group-hover:translate-x-1 transition" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* 4. ACCIO WORK MEGA MENU (Screenshot 7) */}
            {activeMegaMenu === "accio" && (
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8 flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="max-w-lg">
                  <div className="flex items-center gap-2 text-2xl font-extrabold text-[#111111]">
                    <Sparkles className="w-6 h-6 text-[#00966c]" />
                    <span>Accio Work</span>
                  </div>
                  <h3 className="mt-2 text-3xl font-extrabold text-[#111111] leading-tight">
                    Your{" "}
                    <span className="text-[#008a5e]">AI business team</span>{" "}
                    7/24
                  </h3>
                  <p className="mt-3 text-sm text-gray-600">
                    From design to sourcing, let Accio Work handle the heavy
                    lifting. Boost your ROI today!
                  </p>
                  <button
                    type="button"
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00966c] hover:bg-[#007c59] text-white text-sm font-semibold transition cursor-pointer"
                  >
                    <span>Download Accio Work</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Stylized AI Workspace Showcase matching Screenshot 7 */}
                <div className="relative w-full max-w-[460px] rounded-2xl bg-gradient-to-br from-[#bcebd9] via-[#d7f5ea] to-[#a7e6cf] p-5 border border-[#a3e0ca]">
                  <div className="bg-white/95 rounded-xl p-4 shadow-md border border-white">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
                      <span className="text-xs font-bold text-gray-700">
                        AI Sourcing Agents
                      </span>
                      <span className="text-[11px] font-semibold text-[#008a5e] bg-[#e6f7f1] px-2.5 py-0.5 rounded-full">
                        24/7 Always working
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      {["Sourcing AI", "Pricing AI", "Supplier QC"].map(
                        (agent) => (
                          <div
                            key={agent}
                            className="p-2.5 rounded-lg bg-gray-50 border border-gray-100"
                          >
                            <div className="w-7 h-7 mx-auto rounded-full bg-[#e6f7f1] text-[#008a5e] flex items-center justify-center mb-1.5">
                              <Check className="w-4 h-4" />
                            </div>
                            <p className="text-[11px] font-semibold text-gray-800">
                              {agent}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between bg-[#00966c] text-white text-[11px] px-3 py-2 rounded-lg">
                      <span>Top match: Verified Factory · MOQ 500 pcs</span>
                      <span className="font-bold">₹10 / pc</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
}