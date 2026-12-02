"use client";

import Link from "next/link";
import { useState } from "react";

const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001").replace(/\/$/, "");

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
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-text-muted">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20 min-h-[80px]">
          <Link href="/" className="flex items-center gap-4">
            <img
              src="/kisan-mitra-logo.png"
              alt="Kisan Mitra AI"
              className="w-12 h-12 object-contain"
              style={{ maxHeight: '48px', maxWidth: '120px' }}
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-deep-charcoal tracking-tight text-lg">Kisan Mitra AI</span>
              <span className="text-xs text-agricultural-green font-bold tracking-wider uppercase">Farm • Learn • Grow</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="md-only flex items-center gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-deep-charcoal/80 font-medium text-sm transition-colors px-3 py-2.5 rounded-lg hover:bg-warm-ivory hover:text-deep-forest"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-2.5 py-2 rounded-lg border border-text-muted text-[10px] font-medium text-deep-charcoal/80">
                <span>EN</span>
                <span className="text-agricultural-green">Mr</span>
              </div>
              <a
                href={`${adminUrl}/login`}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-deep-forest rounded-xl hover:bg-[#0e3528] transition-colors shadow-lg hover:shadow-glow"
              >
                Owner Console
              </a>
            </div>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="mobile-only p-3 text-deep-charcoal"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="mobile-only mt-6 border-t border-text-muted pt-6 space-y-4 animate-fade-in-up">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 text-deep-charcoal/80 font-medium text-base transition-colors rounded-xl hover:bg-warm-ivory hover:text-deep-forest"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 px-6 py-4">
              <div className="flex items-center gap-1 px-3 py-2 rounded-lg border border-text-muted text-xs font-medium text-deep-charcoal/80">
                <span>EN</span>
                <span className="text-agricultural-green">Mr</span>
              </div>
            </div>
            <a
              href={`${adminUrl}/login`}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-sm font-semibold text-white bg-deep-forest rounded-xl hover:bg-[#0e3528] transition-colors text-center shadow-lg hover:shadow-glow"
            >
              Owner Console
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
