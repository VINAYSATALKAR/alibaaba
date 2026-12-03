"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  ScanSearch,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

const FOOTER_COLUMNS = [
  {
    heading: "About Alibaaba.com",
    links: [
      "Why choose Alibaaba.com",
      "Co-Create Pitch",
      "Corporate responsibility",
      "Careers",
    ],
  },
  {
    heading: "Order protection",
    links: [
      "Secure payments (PayU)",
      "Money-back guarantee",
      "Guaranteed delivery",
      "After-sales protections",
      "Production monitoring & inspection services",
      "Policies and rules",
    ],
  },
  {
    heading: "Source on Alibaaba.com",
    links: [
      "Verified manufacturers",
      "Request for Quotation",
      "Buyer protection warranty",
    ],
  },
  {
    heading: "Help Center",
    links: [
      "Buyer Help Center",
      "Live chat",
      "File a trade dispute",
      "Refunds",
      "Report IP infringement",
      "Report a violation",
    ],
  },
];

const SELL_LINKS = [
  "Sell on Alibaaba.com",
  "Start selling",
  "Check order status",
  "Become a Verified Supplier",
  "Partnerships",
];

const PAYMENT_BADGES = [
  {
    label: "PayU",
    accent: "bg-[#A5C639] text-[#111111] font-extrabold border-[#8eb027]",
  },
  { label: "UPI", accent: "text-[#1f2937] font-extrabold" },
  { label: "VISA", accent: "text-[#1A1F71] font-black italic" },
  { label: "Mastercard", accent: "text-[#EB001B] font-bold" },
  { label: "RuPay", accent: "text-[#094C8F] font-extrabold italic" },
  { label: "AMEX", accent: "bg-[#006FCF] text-white font-bold border-[#006FCF]" },
  { label: "NetBanking", accent: "text-[#374151] font-semibold" },
  { label: "T/T", accent: "text-[#1E3A8A] font-bold" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 text-[#222222]">
      {/* Upper 5-Column Directory */}
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[14px] font-bold text-[#111111] mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#444444]">
                {col.links.map((label) => (
                  <li key={label}>
                    <a
                      href={`#${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="hover:text-[#FF6A00] hover:underline transition"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 5: Sell on Alibaaba.com + Stay Connected */}
          <div>
            <h3 className="text-[14px] font-bold text-[#111111] mb-4">
              Sell on Alibaaba.com
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#444444]">
              {SELL_LINKS.map((label) => (
                <li key={label}>
                  <Link
                    href="/auth?mode=signup&role=supplier"
                    className="hover:text-[#FF6A00] hover:underline transition"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-[14px] font-bold text-[#111111] mt-6 mb-3">
              Stay Connected
            </h4>
            <div className="flex items-center gap-3 text-gray-600">
              {[
                { name: "Facebook", symbol: "f" },
                { name: "LinkedIn", symbol: "in" },
                { name: "X", symbol: "𝕏" },
                { name: "Instagram", symbol: "IG" },
                { name: "YouTube", symbol: "▶" },
                { name: "TikTok", symbol: "♪" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={`#${social.name.toLowerCase()}`}
                  aria-label={social.name}
                  className="w-7 h-7 rounded-md bg-gray-100 hover:bg-[#FF6A00] hover:text-white flex items-center justify-center text-xs font-bold transition"
                >
                  {social.symbol}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Row 1: Security & Payment Method Badges (PayU Prepaid Only) */}
        <div className="mt-10 pt-6 border-t border-gray-100 flex flex-wrap items-center gap-3">
          {/* Security / Verification Badges */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-gray-600">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-gray-200 bg-gray-50">
              <ShieldCheck className="w-3.5 h-3.5 text-[#008a5e]" />
              ID Check
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-gray-200 bg-gray-50">
              <Lock className="w-3.5 h-3.5 text-[#0070f3]" />
              PCI DSS
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-gray-200 bg-gray-50">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#008a5e]" />
              256-bit SSL
            </span>
          </div>

          <span className="hidden sm:inline-block h-5 w-px bg-gray-300 mx-1" />

          {/* Payment Badges */}
          <div className="flex flex-wrap items-center gap-2">
            {PAYMENT_BADGES.map((badge) => (
              <span
                key={badge.label}
                className={`px-2.5 py-1 rounded border border-gray-200 text-[11px] tracking-tight ${badge.accent}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>

        {/* Middle Row 2: Alibaaba Lens + Mobile App Downloads */}
        <div className="mt-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          {/* Left: Alibaaba Lens */}
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#333333]">
            <span>
              Add{" "}
              <a
                href="#lens"
                className="font-bold underline hover:text-[#FF6A00]"
              >
                Alibaaba Lens
              </a>{" "}
              to Chrome
            </span>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF6A00] hover:bg-[#e85d00] text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              <ScanSearch className="w-4 h-4" />
              <span>Alibaaba Lens</span>
            </button>
          </div>

          {/* Right: App Store & Google Play */}
          <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#333333]">
            <span>
              Download{" "}
              <a
                href="#supplier-app"
                className="font-bold underline hover:text-[#FF6A00]"
              >
                Supplier app
              </a>
            </span>
            <span>
              Trade on the go with the{" "}
              <a
                href="#buyer-app"
                className="font-bold underline hover:text-[#FF6A00]"
              >
                Alibaaba.com app
              </a>
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                className="flex items-center gap-2 bg-black hover:opacity-90 text-white px-3.5 py-2 rounded-lg text-left transition cursor-pointer"
              >
                <Smartphone className="w-4 h-4" />
                <span className="leading-tight">
                  <span className="block text-[9px] text-gray-300">
                    Download on the
                  </span>
                  <span className="block text-xs font-bold">App Store</span>
                </span>
              </button>

              <button
                type="button"
                className="flex items-center gap-2 bg-black hover:opacity-90 text-white px-3.5 py-2 rounded-lg text-left transition cursor-pointer"
              >
                <Smartphone className="w-4 h-4 text-[#34a853]" />
                <span className="leading-tight">
                  <span className="block text-[9px] text-gray-300">
                    GET IT ON
                  </span>
                  <span className="block text-xs font-bold">Google Play</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Ecosystem Bar */}
      <div className="w-full bg-[#F5F5F5] border-t border-gray-200 py-6 px-4 text-center text-[12px] text-gray-500">
        <div className="max-w-[1440px] mx-auto space-y-2.5">
          {/* Ecosystem Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            {[
              "Alibaaba Wholesale",
              "Alibaaba Verified",
              "Alibaaba Global",
              "Alibaaba Logistics",
              "Alibaaba Cloud",
              "Alibaaba PayU Trade",
              "Dropshipping Hub",
            ].map((item, idx, arr) => (
              <React.Fragment key={item}>
                <a href="#ecosystem" className="hover:text-[#FF6A00] transition">
                  {item}
                </a>
                {idx < arr.length - 1 && (
                  <span className="text-gray-300">|</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Policy Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            {[
              "Legal Notice",
              "Product Listing Policy",
              "Intellectual Property Protection",
              "Privacy Policy",
              "Your Privacy Choices",
              "Terms of Use",
              "Integrity Compliance",
            ].map((item, idx, arr) => (
              <React.Fragment key={item}>
                <a href="#policy" className="hover:text-[#FF6A00] transition">
                  {item}
                </a>
                {idx < arr.length - 1 && <span>·</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[11.5px] text-gray-400">
            © 1999–2026 Alibaaba.com. All rights reserved. Online prepaid
            payments powered by PayU India.
          </p>
        </div>
      </div>
    </footer>
  );
}