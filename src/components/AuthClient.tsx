"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Store, ShoppingBag } from "lucide-react";

type AccountRole = "buyer" | "supplier";
type AuthStep = "role-select" | "signup-form" | "signin-form";

export default function AuthClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialMode = searchParams.get("mode");
  const initialRole =
    searchParams.get("role") === "supplier" ? "supplier" : "buyer";

  const [role, setRole] = useState<AccountRole>(initialRole);
  const [step, setStep] = useState<AuthStep>(
    initialMode === "signin" ? "signin-form" : "role-select"
  );
  const [language, setLanguage] = useState("English");

  // Form states
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "signup-form") {
      setStatusMessage(
        `Account created as ${role.toUpperCase()} for ${email}. Redirecting...`
      );
    } else {
      setStatusMessage(`Signed in as ${email}. Redirecting...`);
    }
    setTimeout(() => {
      router.push("/");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Minimal Top Bar */}
      <header className="w-full max-w-[1360px] mx-auto px-6 lg:px-12 h-20 flex items-center gap-5">
        <Link href="/" className="flex items-center gap-1.5 select-none">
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

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          aria-label="Select Language"
          className="h-9 px-3 rounded-md border border-gray-300 text-xs font-medium text-[#222222] bg-white outline-none focus:border-[#FF6A00] cursor-pointer"
        >
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Marathi">Marathi</option>
          <option value="Spanish">Spanish</option>
        </select>
      </header>

      {/* Main Split Content */}
      <main className="flex-1 max-w-[1140px] w-full mx-auto px-6 py-4 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* LEFT COLUMN: Lifestyle Hero Image with Frosted Floating Badges */}
        <div className="lg:col-span-6">
          <div className="relative w-full aspect-[4/4.3] max-w-[500px] mx-auto rounded-2xl overflow-hidden shadow-md bg-[#c9a581]">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&h=960&fit=crop&crop=faces"
              alt="Source globally on Alibaaba.com"
              className="w-full h-full object-cover"
            />
            {/* Warm subtle gradient overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/5" />

            {/* Floating Badge 1: FREE shipping */}
            <div className="absolute left-5 bottom-[29%] bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-lg shadow-md flex items-center gap-2.5 border border-white/60">
              <span className="w-[3px] h-4 rounded-full bg-[#FF6A00]" />
              <span className="text-[13px] font-bold text-[#222222]">
                FREE shipping
              </span>
            </div>

            {/* Floating Badge 2: OEM/ODM solutions */}
            <div className="absolute right-5 bottom-[33%] bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-lg shadow-md flex items-center gap-2.5 border border-white/60">
              <span className="w-[3px] h-4 rounded-full bg-[#FF6A00]" />
              <span className="text-[13px] font-bold text-[#222222]">
                OEM/ODM solutions
              </span>
            </div>

            {/* Floating Badge 3: Money-back guarantee */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-[11%] bg-white/85 backdrop-blur-md px-5 py-2.5 rounded-lg shadow-md flex items-center gap-2.5 border border-white/60 whitespace-nowrap">
              <span className="w-[3px] h-4 rounded-full bg-[#FF6A00]" />
              <span className="text-[13px] font-bold text-[#222222]">
                Money-back guarantee
              </span>
            </div>

            {/* Bottom Disclaimer */}
            <p className="absolute bottom-3 left-5 text-[11px] text-white/90">
              *Eligibility restrictions apply. Terms &amp; Conditions apply.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Role Selector / Signup Form / Sign In Form */}
        <div className="lg:col-span-6 max-w-[400px] w-full mx-auto lg:mx-0">
          {/* STEP 1: BUYER / SUPPLIER SELECTION (Matches Screenshot 10) */}
          {step === "role-select" && (
            <div>
              <h1 className="text-[22px] font-bold text-[#222222] leading-snug">
                Which account would you like to create?
              </h1>

              <div className="mt-6 space-y-4">
                {/* Buyer Card */}
                <button
                  type="button"
                  onClick={() => setRole("buyer")}
                  className={`w-full text-left p-4 rounded-xl border transition flex items-center justify-between gap-4 cursor-pointer ${
                    role === "buyer"
                      ? "border-[#222222] ring-1 ring-[#222222] bg-white"
                      : "border-gray-200 hover:border-gray-400 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        role === "buyer"
                          ? "border-[#222222]"
                          : "border-gray-300"
                      }`}
                    >
                      {role === "buyer" && (
                        <span className="w-2 h-2 rounded-full bg-[#222222]" />
                      )}
                    </span>
                    <div>
                      <p className="text-[15px] font-bold text-[#222222]">
                        Buyer
                      </p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        Access over 200 million products from 200,000 suppliers
                      </p>
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-lg bg-orange-50 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                </button>

                {/* Supplier Card */}
                <button
                  type="button"
                  onClick={() => setRole("supplier")}
                  className={`w-full text-left p-4 rounded-xl border transition flex items-center justify-between gap-4 cursor-pointer ${
                    role === "supplier"
                      ? "border-[#222222] ring-1 ring-[#222222] bg-white"
                      : "border-gray-200 hover:border-gray-400 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        role === "supplier"
                          ? "border-[#222222]"
                          : "border-gray-300"
                      }`}
                    >
                      {role === "supplier" && (
                        <span className="w-2 h-2 rounded-full bg-[#222222]" />
                      )}
                    </span>
                    <div>
                      <p className="text-[15px] font-bold text-[#222222]">
                        Supplier
                      </p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        Sell your products to 40 million business buyers
                        worldwide
                      </p>
                    </div>
                  </div>
                  <div className="w-11 h-11 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center shrink-0">
                    <Store className="w-6 h-6" />
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStep("signup-form")}
                className="mt-10 w-full h-11 rounded-full bg-[#E65100] hover:bg-[#d14900] text-white font-semibold text-sm transition cursor-pointer"
              >
                Continue
              </button>

              <p className="mt-4 text-xs text-gray-600">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setStep("signin-form")}
                  className="font-semibold text-[#222222] underline hover:text-[#FF6A00] cursor-pointer"
                >
                  Sign in
                </button>
              </p>
            </div>
          )}

          {/* STEP 2: CREATE ACCOUNT FORM */}
          {step === "signup-form" && (
            <div>
              <button
                type="button"
                onClick={() => setStep("role-select")}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-[#FF6A00] mb-4 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Change account type ({role})</span>
              </button>

              <h1 className="text-[22px] font-bold text-[#222222]">
                Create {role === "buyer" ? "Buyer" : "Supplier"} account
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Join Alibaaba.com with secure prepaid PayU trade protection.
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-10 px-3.5 rounded-lg border border-gray-300 text-sm focus:border-[#FF6A00] outline-none"
                  />
                </div>

                {role === "supplier" && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Company / Business Name
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Enter registered business name"
                      className="w-full h-10 px-3.5 rounded-lg border border-gray-300 text-sm focus:border-[#FF6A00] outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-10 px-3.5 rounded-lg border border-gray-300 text-sm focus:border-[#FF6A00] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full h-10 pl-3.5 pr-10 rounded-lg border border-gray-300 text-sm focus:border-[#FF6A00] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-[11px] text-gray-500 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 accent-[#FF6A00]"
                  />
                  <span>
                    I agree to the Alibaaba.com Free Membership Agreement,
                    Terms of Use, and Privacy Policy.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full h-11 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-sm transition cursor-pointer"
                >
                  Create account
                </button>
              </form>

              <p className="mt-4 text-xs text-gray-600">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setStep("signin-form")}
                  className="font-semibold text-[#222222] underline hover:text-[#FF6A00] cursor-pointer"
                >
                  Sign in
                </button>
              </p>
            </div>
          )}

          {/* SIGN IN FORM (Shares exact same left image layout) */}
          {step === "signin-form" && (
            <div>
              <h1 className="text-[22px] font-bold text-[#222222]">
                Sign in to Alibaaba.com
              </h1>
              <p className="text-xs text-gray-500 mt-1">
                Access your orders, supplier messages, and RFQs.
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Email or Member ID
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full h-10 px-3.5 rounded-lg border border-gray-300 text-sm focus:border-[#FF6A00] outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-gray-700">
                      Password
                    </label>
                    <a
                      href="#forgot"
                      className="text-xs text-[#FF6A00] hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full h-10 pl-3.5 pr-10 rounded-lg border border-gray-300 text-sm focus:border-[#FF6A00] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-full bg-[#FF6A00] hover:bg-[#e85d00] text-white font-semibold text-sm transition cursor-pointer"
                >
                  Sign in
                </button>
              </form>

              <div className="my-5 flex items-center gap-3 text-xs text-gray-400">
                <span className="h-px flex-1 bg-gray-200" />
                <span>Or continue with</span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>

              <div className="flex items-center justify-center gap-6">
                <button
                  type="button"
                  className="w-10 h-10 rounded-full bg-[#1877F2] text-white font-extrabold text-lg hover:opacity-90 cursor-pointer"
                >
                  f
                </button>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer"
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
                </button>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full bg-[#0A66C2] text-white font-bold text-sm hover:opacity-90 cursor-pointer"
                >
                  in
                </button>
              </div>

              <p className="mt-6 text-xs text-gray-600">
                New to Alibaaba.com?{" "}
                <button
                  type="button"
                  onClick={() => setStep("role-select")}
                  className="font-semibold text-[#222222] underline hover:text-[#FF6A00] cursor-pointer"
                >
                  Create account
                </button>
              </p>
            </div>
          )}

          {statusMessage && (
            <div className="mt-5 p-3 rounded-lg bg-green-50 border border-green-200 text-xs font-medium text-green-800">
              {statusMessage}
            </div>
          )}
        </div>
      </main>

      {/* Minimal Auth Footer */}
      <footer className="py-6 text-center text-[11px] text-gray-400 border-t border-gray-100">
        © {new Date().getFullYear()} Alibaaba.com. All rights reserved.
      </footer>
    </div>
  );
}