"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Heart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const navLinks = [
  { label: "Our care", teLabel: "మా సేవలు", href: "/our-care" },
  { label: "Admissions", teLabel: "ప్రవేశాలు", href: "/admissions" },
  { label: "Life here", teLabel: "ఇక్కడ జీవనం", href: "/life-here" },
  { label: "Our story", teLabel: "మా కథ", href: "/our-story" },
  { label: "Gallery", teLabel: "గ్యాలరీ", href: "/gallery" },
  { label: "Volunteer", teLabel: "స్వచ్ఛంద సేవ", href: "/volunteer" },
  { label: "Events", teLabel: "కార్యక్రమాలు", href: "/events" },
  { label: "Collaborate", teLabel: "సహకరించండి", href: "/collaborate" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#B44C0A]/20 shadow-sm">
      <div className="w-full px-3 sm:px-5">
        <div className="flex items-center justify-between h-20 sm:h-24 gap-2 sm:gap-3">
          {/* Left: Logo moved flush left + tiny inner padding so S and T have breathing room */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative h-16 w-16 sm:h-[74px] sm:w-[74px] p-1.5 sm:p-2 overflow-hidden rounded-full bg-white shrink-0">
              <div className="relative w-full h-full">
                <Image
                  src="/images/logo.jpg"
                  alt="Sreerama Raksha Trust Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <div className="leading-tight whitespace-nowrap">
              <span className="block font-serif text-lg sm:text-xl lg:text-[23px] font-extrabold tracking-tight text-[#0F1B2B] group-hover:text-[#B44C0A] transition-colors">
                {lang === "en" ? "Sreerama Raksha" : "శ్రీరామ రక్ష"}
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold text-[#B44C0A]">
                {lang === "en"
                  ? "Residential care, Hyderabad"
                  : "రెసిడెన్షియల్ కేర్, హైదరాబాద్"}
              </span>
            </div>
          </Link>

          {/* Center: Nav Links constrained so Telugu doesn't push Donate right */}
          <nav className="hidden xl:flex items-center justify-center flex-1 min-w-0 gap-0.5 2xl:gap-1.5 px-1">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-2 2xl:px-3 py-1.5 rounded-lg text-[13.5px] 2xl:text-[15px] font-bold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "bg-[#FCE8D5] text-[#B44C0A]"
                      : "text-[#0F1B2B] hover:bg-[#FCE8D5] hover:text-[#B44C0A]"
                  }`}
                >
                  {lang === "en" ? link.label : link.teLabel}
                  {isActive && (
                    <span className="absolute left-2 right-2 -bottom-0.5 h-[3px] bg-[#B44C0A] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Fixed-width Language Toggle + Donate Button */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="w-[74px] text-center rounded-lg border-2 border-[#0F1B2B]/25 bg-white px-2 py-2 text-xs sm:text-sm font-bold text-[#0F1B2B] hover:bg-[#FCE8D5] hover:border-[#B44C0A] transition-colors cursor-pointer shrink-0"
              aria-label="Toggle language between English and Telugu"
            >
              {lang === "en" ? "తెలుగు" : "English"}
            </button>

            <Link
              href="/donate"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-xl bg-[#B44C0A] px-5 lg:px-7 py-3 lg:py-3.5 text-base lg:text-lg font-extrabold text-white shadow-md shadow-[#B44C0A]/30 hover:bg-[#933D07] transition-all whitespace-nowrap shrink-0"
            >
              <Heart className="h-4 w-4 lg:h-5 lg:w-5 fill-white shrink-0" />
              {lang === "en" ? "Donate Now" : "విరాళం"}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden rounded-lg p-2 text-[#0F1B2B] hover:bg-[#FCE8D5]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="h-7 w-7" />
              ) : (
                <Menu className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#B44C0A]/15 bg-white px-4 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                    isActive
                      ? "bg-[#FCE8D5] text-[#B44C0A] border-l-4 border-[#B44C0A]"
                      : "text-[#0F1B2B] hover:bg-[#FCE8D5] hover:text-[#B44C0A]"
                  }`}
                >
                  {lang === "en" ? link.label : link.teLabel}
                </Link>
              );
            })}
            <Link
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#B44C0A] px-6 py-4 text-lg font-extrabold text-white hover:bg-[#933D07]"
            >
              <Heart className="h-5 w-5 fill-white" />
              {lang === "en" ? "Donate Now" : "విరాళం ఇవ్వండి"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}