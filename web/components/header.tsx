"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/features", label: "Features" },
  { href: "/ecosystem", label: "Agricultural Ecosystem" },
  { href: "/farmer-services", label: "Farmer Services" },
  { href: "/crops", label: "Supported Crops" },
  { href: "/knowledge", label: "Knowledge Centre" },
  { href: "/shops", label: "Agricultural Shops" },
  { href: "/consultants", label: "Agricultural Consultants" },
  { href: "/plans", label: "Subscription Plans" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#d5e2d5]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <img src="/kisan-mitra-logo.png" alt="Kisan Mitra AI" className="h-10 w-10" />
            <div className="flex flex-col">
              <span className="font-extrabold text-[#202923] tracking-tight text-lg">Kisan Mitra AI</span>
              <span className="text-[10px] text-[#34785A] font-bold tracking-wider uppercase">Farm • Learn • Grow</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#202923]/80 font-medium text-sm hover:text-[#174C38] transition-colors px-3 py-2 rounded-lg hover:bg-[#F7F7F2]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#174C38] rounded-xl hover:bg-[#0e3528] transition-colors whitespace-nowrap"
            >
              Owner Console
            </Link>
          </nav>

          <button
            className="md:hidden p-2.5 text-[#202923]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-4 border-t border-[#d5e2d5] pt-4 space-y-3 animate-fade-in-up">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-[#202923]/80 font-medium text-sm hover:text-[#174C38] transition-colors rounded-lg hover:bg-[#F7F7F2]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#174C38] rounded-xl hover:bg-[#0e3528] transition-colors text-center"
            >
              Owner Console
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
