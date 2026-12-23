"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, HeartHandshake } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo + Brand Name */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="relative h-14 w-14 overflow-hidden rounded-full border border-gray-100 bg-white">
              <Image
                src="/images/logo.jpg"
                alt="Sreerama Raksha Trust Logo"
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block text-lg sm:text-xl font-extrabold tracking-tight text-brand-indigo">
                SREERAMA RAKSHA
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-orange">
                Trust • Residential Care
              </span>
            </div>
          </Link>

          {/* Center/Right: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-brand-charcoal hover:text-brand-indigo transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Donate CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/#donate"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-orange/25 hover:bg-orange-600 transition-all"
            >
              <HeartHandshake className="h-4 w-4" />
              Donate Now
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg p-2 text-brand-indigo hover:bg-gray-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-5 shadow-lg">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-brand-charcoal hover:bg-brand-cream hover:text-brand-indigo"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#donate"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-base font-bold text-white"
            >
              <HeartHandshake className="h-5 w-5" />
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}