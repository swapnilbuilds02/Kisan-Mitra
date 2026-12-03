"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001").replace(/\/$/, "");

const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/features", label: "Features" },
  { href: "/crops", label: "Crops" },
  { href: "/knowledge", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

const mobileNav = [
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
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-text-muted">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20 min-h-[80px]">
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 whitespace-nowrap">
            <img
              src="/kisan-mitra-logo.png"
              alt="Kisan Mitra AI"
              className="w-12 h-12 object-contain"
              style={{ maxHeight: "48px", maxWidth: "120px" }}
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-deep-charcoal tracking-tight text-lg">Kisan Mitra AI</span>
              <span className="text-xs text-agricultural-green font-bold tracking-wider uppercase">Farm • Learn • Grow</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {primaryNav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap font-medium text-sm px-4 py-2.5 rounded-full transition-colors ${
                    active
                      ? "bg-warm-ivory text-deep-forest"
                      : "text-deep-charcoal/80 hover:bg-warm-ivory hover:text-deep-forest"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <a
              href={`${adminUrl}/login`}
              className="inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-semibold text-deep-forest bg-white border-2 border-deep-forest rounded-xl hover:bg-deep-forest hover:text-white transition-colors"
            >
              Owner Console
            </a>
            <Link
              href="/farmer-services"
              className="inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 text-sm font-semibold text-white bg-deep-forest rounded-xl hover:bg-[#0e3528] transition-colors shadow-lg hover:shadow-glow"
            >
              Get Started <span className="text-xs">→</span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="inline-flex lg:hidden p-3 text-deep-charcoal"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="lg:hidden mt-4 border-t border-text-muted pt-4 pb-4 space-y-2 animate-fade-in-up">
            {mobileNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-deep-charcoal/80 font-medium text-base transition-colors rounded-xl hover:bg-warm-ivory hover:text-deep-forest"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <a
                href={`${adminUrl}/login`}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm font-semibold text-deep-forest bg-white border-2 border-deep-forest rounded-xl hover:bg-deep-forest hover:text-white transition-colors text-center"
              >
                Owner Console
              </a>
              <Link
                href="/farmer-services"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm font-semibold text-white bg-deep-forest rounded-xl hover:bg-[#0e3528] transition-colors text-center shadow-lg hover:shadow-glow"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
