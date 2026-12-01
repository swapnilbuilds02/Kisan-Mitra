import Link from "next/link";

const footerCols = [
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact Us" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms and Conditions" },
    ],
  },
  {
    heading: "For Farmers",
    links: [
      { href: "/features", label: "Features" },
      { href: "/farmer-services", label: "Farmer Services" },
      { href: "/crops", label: "Supported Crops" },
      { href: "/knowledge", label: "Knowledge Centre" },
    ],
  },
  {
    heading: "Partners",
    links: [
      { href: "/shops", label: "Agricultural Shops" },
      { href: "/consultants", label: "Agricultural Consultants" },
      { href: "/plans", label: "Subscription Plans" },
      { href: "/ecosystem", label: "Agricultural Ecosystem" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#202923] text-[#FFFFFF] mt-auto border-t border-[#34785A]/30">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 border-b border-[#34785A]/20 pb-8">
          <div className="flex items-center gap-3">
            <img src="/kisan-mitra-logo.png" alt="Kisan Mitra AI" className="h-9 w-9" />
            <div className="flex flex-col">
              <span className="font-extrabold text-[#FFFFFF] tracking-tight text-lg">Kisan Mitra AI</span>
              <span className="text-[10px] text-[#34785A] font-bold tracking-wider uppercase">Farm • Learn • Grow</span>
            </div>
          </div>
          <p className="text-[#526e5a]/70 text-sm max-w-xs md:max-w-none text-center md:text-right">
            AI-powered farming intelligence for Indian farmers
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {footerCols.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[#FFFFFF] font-bold text-sm mb-6 uppercase tracking-wider">{col.heading}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#b9cbbd]/90 text-sm hover:text-[#FFFFFF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#34785A]/20 pt-8 text-center">
          <p className="text-[#526e5a]/60 text-xs">
            © 2026 Kisan Mitra AI. All rights reserved. Draft for owner review.
          </p>
        </div>
      </div>
    </footer>
  );
}
