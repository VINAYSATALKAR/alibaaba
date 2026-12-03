"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
type UtilityPopoverType = "deliver" | "lang" | "cart" | "signin" | null;

const COUNTRIES = [
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "DE", name: "Germany" },
  { code: "SG", name: "Singapore" },
  { code: "AU", name: "Australia" },
];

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

function CountryFlag({ code }: { code: string }) {
  if (code === "IN") {
    return (
      <svg
        className="w-4 h-3 rounded-[2px] border border-gray-200 shrink-0"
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
    );
  }
  return (
    <span className="inline-flex items-center justify-center w-4 h-3 rounded-[2px] bg-gray-200 text-[8px] font-bold text-gray-700 shrink-0">
      {code}
    </span>
  );
}

interface HeaderProps {
  onTriggerSearch?: (query: string) => void;
}

export default function Header({ onTriggerSearch }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuType>(null);
  const [activePopover, setActivePopover] = useState<UtilityPopoverType>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    CATEGORIES_DATA[0].id
  );

  // Deliver-to Location state
  const [countryCode, setCountryCode] = useState("IN");
  const [zipCode, setZipCode] = useState("");
  const [tempCountry, setTempCountry] = useState("IN");
  const [tempZip, setTempZip] = useState("");

  // Language & Currency state
  const [language, setLanguage] = useState("English");
  const [currency, setCurrency] = useState("INR - Indian Rupee");
  const [tempLang, setTempLang] = useState("English");
  const [tempCurrency, setTempCurrency] = useState("INR - Indian Rupee");

  // Sticky Search & Attachment state
  const [searchQuery, setSearchQuery] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [stickyFileName, setStickyFileName] = useState<string | null>(null);

  const stickyImageInputRef = useRef<HTMLInputElement>(null);
  const stickyFileInputRef = useRef<HTMLInputElement>(null);
  const megaCloseRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const popoverCloseRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 240);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Mega-menu hover handlers
  const openMenu = (menu: MegaMenuType) => {
    if (megaCloseRef.current) clearTimeout(megaCloseRef.current);
    setActivePopover(null);
    setActiveMegaMenu(menu);
  };

  const scheduleCloseMenu = () => {
    megaCloseRef.current = setTimeout(() => setActiveMegaMenu(null), 150);
  };

  const cancelCloseMenu = () => {
    if (megaCloseRef.current) clearTimeout(megaCloseRef.current);
  };

  // Top-right utility popover hover handlers
  const openPopover = (popover: UtilityPopoverType) => {
    if (popoverCloseRef.current) clearTimeout(popoverCloseRef.current);
    setActiveMegaMenu(null);
    if (popover === "deliver") {
      setTempCountry(countryCode);
      setTempZip(zipCode);
    } else if (popover === "lang") {
      setTempLang(language);
      setTempCurrency(currency);
    }
    setActivePopover(popover);
  };

  const scheduleClosePopover = () => {
    popoverCloseRef.current = setTimeout(() => setActivePopover(null), 160);
  };

  const cancelClosePopover = () => {
    if (popoverCloseRef.current) clearTimeout(popoverCloseRef.current);
  };

  const handleSaveLocation = () => {
    setCountryCode(tempCountry);
    setZipCode(tempZip.trim());
    setActivePopover(null);
  };

  const handleSaveLangCurrency = () => {
    setLanguage(tempLang);
    setCurrency(tempCurrency);
    setActivePopover(null);
  };

  const currencyCode = currency.split(" - ")[0];
  const activeCategory =
    CATEGORIES_DATA.find((c) => c.id === activeCategoryId) ||
    CATEGORIES_DATA[0];

  const handleStickySearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q =
      searchQuery.trim() ||
      (stickyFileName
        ? `File: ${stickyFileName}`
        : SEARCH_PLACEHOLDERS[placeholderIndex]);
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
          <Link
            href="/"
            className="flex items-center gap-1.5 shrink-0 select-none"
          >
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
          </Link>

          {/* Compact Search Bar — appears ONLY when scrolled down */}
          {isScrolled && (
            <form
              onSubmit={handleStickySearchSubmit}
              className="hidden md:flex flex-1 max-w-[540px] items-center h-[42px] rounded-full border border-gray-300 focus-within:border-[#FF6A00] bg-white pl-4 pr-1 transition shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
            >
              {/* Hidden inputs matching Hero Search */}
              <input
                ref={stickyImageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setStickyFileName(file.name);
                    onTriggerSearch?.(`Image Search: ${file.name}`);
                  }
                }}
              />
              <input
                ref={stickyFileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.csv,.xlsx"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setStickyFileName(file.name);
                    onTriggerSearch?.(`File Search: ${file.name}`);
                  }
                }}
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  stickyFileName
                    ? `Attached: ${stickyFileName}`
                    : SEARCH_PLACEHOLDERS[placeholderIndex]
                }
                className="flex-1 bg-transparent text-sm text-[#222222] placeholder:text-gray-400 outline-none min-w-0"
              />

              {stickyFileName && (
                <button
                  type="button"
                  onClick={() => setStickyFileName(null)}
                  title="Clear attachment"
                  className="text-xs text-[#FF6A00] font-bold px-1.5 hover:underline cursor-pointer"
                >
                  ×
                </button>
              )}

              {/* Image Search Icon with hover tooltip */}
              <div className="relative group">
                <button
                  type="button"
                  aria-label="Image Search"
                  onClick={() => stickyImageInputRef.current?.click()}
                  className="p-2 text-gray-700 hover:text-[#FF6A00] transition cursor-pointer"
                >
                  <Camera className="w-[18px] h-[18px]" />
                </button>
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap bg-[#222222] text-white text-[11px] font-medium px-2.5 py-1 rounded-md shadow-md z-50">
                  Image Search
                </span>
              </div>

              {/* Search with File Icon with hover tooltip */}
              <div className="relative group mr-1">
                <button
                  type="button"
                  aria-label="Search with File"
                  onClick={() => stickyFileInputRef.current?.click()}
                  className="p-2 text-gray-700 hover:text-[#FF6A00] transition cursor-pointer"
                >
                  <FileText className="w-[18px] h-[18px]" />
                </button>
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap bg-[#222222] text-white text-[11px] font-medium px-2.5 py-1 rounded-md shadow-md z-50">
                  Search with File
                </span>
              </div>

              <button
                type="submit"
                className="flex items-center gap-1.5 h-[34px] px-5 rounded-full bg-gradient-to-r from-[#FF8C1A] to-[#FF5500] text-white text-sm font-semibold hover:brightness-105 transition cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
                <span>Search</span>
              </button>
            </form>
          )}

          {/* Right Utility Actions */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0 text-[13px] text-[#222222]">
            {/* 1. DELIVER TO HOVER POPOVER */}
            <div
              className="relative hidden sm:block"
              onMouseEnter={() => openPopover("deliver")}
              onMouseLeave={scheduleClosePopover}
            >
              <button
                type="button"
                className="flex flex-col items-start leading-tight hover:text-[#FF6A00] transition cursor-pointer py-1"
              >
                <span className="text-[11px] text-gray-500">Deliver to:</span>
                <span className="flex items-center gap-1.5 font-semibold text-xs mt-0.5">
                  <CountryFlag code={countryCode} />
                  <span>
                    {zipCode ? `${countryCode} ${zipCode}` : countryCode}
                  </span>
                </span>
              </button>

              {activePopover === "deliver" && (
                <div
                  onMouseEnter={cancelClosePopover}
                  onMouseLeave={scheduleClosePopover}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50"
                >
                  <div className="relative w-[360px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-200 p-6">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45" />
                    <h3 className="text-[16px] font-bold text-[#222222]">
                      Specify your location
                    </h3>
                    <p className="text-xs text-gray-500 mt-1.5">
                      Shipping options and fees vary based on your location
                    </p>

                    <Link
                      href="/auth?mode=signin"
                      className="mt-4 w-full h-10 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-sm flex items-center justify-center transition"
                    >
                      Sign in to add address
                    </Link>

                    <div className="my-4 flex items-center gap-3 text-xs text-gray-400">
                      <span className="h-px flex-1 bg-gray-200" />
                      <span>Or</span>
                      <span className="h-px flex-1 bg-gray-200" />
                    </div>

                    <div className="space-y-3">
                      <div className="relative flex items-center border border-gray-300 rounded-lg px-3 h-10 bg-white focus-within:border-[#FF6A00]">
                        <CountryFlag code={tempCountry} />
                        <select
                          value={tempCountry}
                          onChange={(e) => setTempCountry(e.target.value)}
                          className="w-full pl-2.5 text-sm text-[#222222] bg-transparent outline-none cursor-pointer"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <input
                        type="text"
                        value={tempZip}
                        onChange={(e) => setTempZip(e.target.value)}
                        placeholder="Enter ZIP or postal code"
                        className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-[#222222] placeholder:text-gray-400 focus:border-[#FF6A00] outline-none"
                      />

                      <button
                        type="button"
                        onClick={handleSaveLocation}
                        className="w-full h-10 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-sm transition cursor-pointer mt-1"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. LANGUAGE & CURRENCY HOVER POPOVER */}
            <div
              className="relative"
              onMouseEnter={() => openPopover("lang")}
              onMouseLeave={scheduleClosePopover}
            >
              <button
                type="button"
                className="flex items-center gap-1.5 hover:text-[#FF6A00] transition py-2 cursor-pointer"
              >
                <Globe className="w-[18px] h-[18px] text-gray-700" />
                <span className="hidden xl:inline font-medium">
                  {language}-{currencyCode}
                </span>
              </button>

              {activePopover === "lang" && (
                <div
                  onMouseEnter={cancelClosePopover}
                  onMouseLeave={scheduleClosePopover}
                  className="absolute right-0 top-full pt-2.5 z-50"
                >
                  <div className="relative w-[340px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-200 p-6">
                    <div className="absolute -top-2 right-12 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45" />
                    <h3 className="text-[15px] font-bold text-[#222222]">
                      Set language and currency
                    </h3>
                    <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                      Select your preferred language and currency. You can
                      update the settings at any time.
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
                          <option value="USD - US Dollar">
                            USD - US Dollar
                          </option>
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
                </div>
              )}
            </div>

            {/* 3. SHOPPING CART HOVER POPOVER */}
            <div
              className="relative"
              onMouseEnter={() => openPopover("cart")}
              onMouseLeave={scheduleClosePopover}
            >
              <Link
                href="#cart"
                aria-label="Shopping Cart"
                className="flex items-center py-2 hover:text-[#FF6A00] transition"
              >
                <ShoppingCart className="w-[19px] h-[19px]" />
              </Link>

              {activePopover === "cart" && (
                <div
                  onMouseEnter={cancelClosePopover}
                  onMouseLeave={scheduleClosePopover}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50"
                >
                  <div className="relative w-[330px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-200 p-6">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45" />
                    <h3 className="text-[15px] font-bold text-[#222222]">
                      Shopping cart
                    </h3>

                    <div className="py-7 flex flex-col items-center justify-center text-center">
                      {/* Platform Trolley + Parcel SVG */}
                      <svg
                        viewBox="0 0 96 84"
                        className="w-20 h-20 mb-3"
                        fill="none"
                      >
                        <path
                          d="M67 16L76 20L63 54"
                          stroke="#9CA3AF"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M16 54L46 69L66 56L36 41L16 54Z"
                          fill="#D1D5DB"
                        />
                        <path
                          d="M16 54L46 69V73L16 58V54Z"
                          fill="#9CA3AF"
                        />
                        <circle cx="24" cy="64" r="4" fill="#4B5563" />
                        <circle cx="44" cy="74" r="4" fill="#4B5563" />
                        <circle cx="62" cy="61" r="4" fill="#4B5563" />
                        <path
                          d="M25 32L45 21L64 31L44 42L25 32Z"
                          fill="#F5CBA7"
                        />
                        <path
                          d="M25 32L44 42V61L25 51V32Z"
                          fill="#E5B083"
                        />
                        <path
                          d="M44 42L64 31V50L44 61V42Z"
                          fill="#D49563"
                        />
                        <path
                          d="M34 27L53 37L57 35L38 25L34 27Z"
                          fill="#FDEBD0"
                        />
                      </svg>
                      <p className="text-[14px] font-semibold text-[#222222]">
                        Your cart is empty
                      </p>
                    </div>

                    <Link
                      href="#cart"
                      className="w-full h-10 rounded-full border border-[#333333] hover:bg-gray-50 text-[#222222] font-semibold text-sm flex items-center justify-center transition"
                    >
                      Go to cart
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 4. SIGN IN HOVER POPOVER */}
            <div
              className="relative"
              onMouseEnter={() => openPopover("signin")}
              onMouseLeave={scheduleClosePopover}
            >
              <Link
                href="/auth?mode=signin"
                className="flex items-center gap-1.5 hover:text-[#FF6A00] transition py-2"
              >
                <User className="w-[18px] h-[18px]" />
                <span className="hidden sm:inline font-medium underline-offset-2 hover:underline">
                  Sign in
                </span>
              </Link>

              {activePopover === "signin" && (
                <div
                  onMouseEnter={cancelClosePopover}
                  onMouseLeave={scheduleClosePopover}
                  className="absolute right-[-85px] sm:right-[-60px] top-full pt-2.5 z-50"
                >
                  <div className="relative w-[335px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] border border-gray-200 overflow-hidden">
                    <div className="absolute -top-2 right-[95px] w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45" />

                    <div className="max-h-[460px] overflow-y-auto alibaaba-scroll p-6">
                      <h3 className="text-[15px] font-bold text-[#222222]">
                        Welcome to Alibaaba.com!
                      </h3>

                      <Link
                        href="/auth?mode=signin"
                        className="mt-4 w-full h-10 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-sm flex items-center justify-center transition"
                      >
                        Sign in
                      </Link>

                      <p className="mt-4 text-center text-xs text-gray-600">
                        Or, continue with:
                      </p>

                      {/* Social Icons Row */}
                      <div className="mt-3 flex items-center justify-center gap-7">
                        <Link
                          href="/auth?mode=signin"
                          title="Continue with Facebook"
                          className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90 transition font-extrabold text-lg"
                        >
                          f
                        </Link>
                        <Link
                          href="/auth?mode=signin"
                          title="Continue with Google"
                          className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition"
                        >
                          <svg viewBox="0 0 24 24" className="w-5 h-5">
                            <path
                              fill="#EA4335"
                              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                            <path
                              fill="#4285F4"
                              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                            />
                            <path
                              fill="#34A853"
                              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-.98.66-2.23 1.06-3.42 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                          </svg>
                        </Link>
                        <Link
                          href="/auth?mode=signin"
                          title="Continue with LinkedIn"
                          className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:opacity-90 transition font-bold text-sm"
                        >
                          in
                        </Link>
                      </div>

                      <p className="mt-4 text-[11px] leading-relaxed text-gray-500">
                        By signing in via social media, I agree to{" "}
                        <a
                          href="#terms"
                          className="underline hover:text-[#FF6A00]"
                        >
                          the Alibaaba.com Free Membership Agreement
                        </a>{" "}
                        and{" "}
                        <a
                          href="#privacy"
                          className="underline hover:text-[#FF6A00]"
                        >
                          Privacy Policy
                        </a>
                        , and to receive emails about the platform&apos;s
                        products and services.
                      </p>

                      <hr className="my-4 border-gray-200" />

                      <nav className="flex flex-col space-y-1 text-[14px] text-[#222222]">
                        {[
                          { label: "My Alibaaba", href: "/auth?mode=signin" },
                          { label: "Orders", href: "/auth?mode=signin" },
                          { label: "Messages", href: "/auth?mode=signin" },
                          { label: "RFQs", href: "/auth?mode=signin" },
                          { label: "Favorites", href: "/auth?mode=signin" },
                          { label: "Account", href: "/auth?mode=signin" },
                        ].map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="py-2 px-1 rounded-md hover:bg-gray-50 hover:text-[#FF6A00] transition font-medium"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 5. CREATE ACCOUNT PILL BUTTON */}
            <Link
              href="/auth?mode=signup"
              className="h-9 px-5 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-[13px] flex items-center justify-center transition"
            >
              Create account
            </Link>
          </div>
        </div>

        {/* Sub-Navigation Bar */}
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-10 flex items-center justify-between text-[13px] text-[#333333] overflow-x-auto">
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
            <Link
              href="/auth?mode=signup&role=supplier"
              className="hover:text-[#FF6A00] transition whitespace-nowrap"
            >
              Sell on Alibaaba.com
            </Link>
          </nav>
        </div>

        {/* MEGA MENUS (All Categories, About, Help Center, Accio Work) */}
        {activeMegaMenu && (
          <div
            onMouseEnter={cancelCloseMenu}
            onMouseLeave={scheduleCloseMenu}
            className="absolute left-0 top-full w-full bg-white border-t border-gray-200 shadow-2xl z-50"
          >
            {activeMegaMenu === "categories" && (
              <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 flex gap-6 h-[420px]">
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