import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-36 bg-white">
        <div className="container mx-auto px-6 position-relative">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Left Column: Content */}
            <div className="flex flex-col justify-center lg:justify-start lg:text-left text-center lg:text-left animate-fade-in-up animate-delay-100">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-agricultural-green/10 text-agricultural-green text-xs font-semibold tracking-wide uppercase mb-6">
                Kisan Mitra AI
              </div>
              <h1 className="text-deep-charcoal font-extrabold text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 tracking-tight">
                Your AI Partner for Smarter &amp; More<br />
                <span className="text-agricultural-green font-extrabold">Profitable Farming</span>
              </h1>
              <p className="text-text-muted text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                Kisan Mitra AI is an intelligent agricultural platform that gives personalized crop guidance, weather updates, operation planning and expert support — all in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <Link href="/farmer-services" className="inline-flex items-center justify-center gap-3 px-9 py-4.5 bg-agricultural-green text-white font-bold rounded-xl text-lg hover:bg-[#2a5d48] transition-colors shadow-lg hover:shadow-glow">
                  Get Started Free <span className="text-xs">→</span>
                </Link>
                <Link href="/features" className="inline-flex items-center justify-center gap-3 px-9 py-4.5 border-2 border-agricultural-green text-agricultural-green font-bold rounded-xl text-lg hover:bg-agricultural-green hover:text-white transition-colors">
                  <span className="w-4 h-4 flex-shrink-0">▶</span> Learn More
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="bg-white border border-text-muted rounded-lg p-4 flex items-center gap-3">
                  <div className="w-6 h-6 bg-agricultural-green/10 rounded-lg flex items-center justify-center text-agricultural-green">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-deep-charcoal font-medium text-sm">AI Advisory</span>
                </div>
                <div className="bg-white border border-text-muted rounded-lg p-4 flex items-center gap-3">
                  <div className="w-6 h-6 bg-agricultural-green/10 rounded-lg flex items-center justify-center text-agricultural-green">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-deep-charcoal font-medium text-sm">Weather Updates</span>
                </div>
                <div className="bg-white border border-text-muted rounded-lg p-4 flex items-center gap-3">
                  <div className="w-6 h-6 bg-agricultural-green/10 rounded-lg flex items-center justify-center text-agricultural-green">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-deep-charcoal font-medium text-sm">Crop Planner</span>
                </div>
                <div className="bg-white border border-text-muted rounded-lg p-4 flex items-center gap-3">
                  <div className="w-6 h-6 bg-agricultural-green/10 rounded-lg flex items-center justify-center text-agricultural-green">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <span className="text-deep-charcoal font-medium text-sm">Expert Support</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Image + AI Widgets */}
            <div className="hidden lg:block animate-fade-in-up animate-delay-200 relative">
              <div className="relative w-full h-[500px]">
                {/* Hero background placeholder - SVG pattern instead of missing photo */}
                <div className="absolute inset-0 bg-gradient-to-b from-warm-ivory via-white to-deep-forest/5 overflow-hidden">
                  <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="w-full h-full text-agricultural-green/10">
                    <path d="M0 400 Q 250 200 500 400 T 1000 200 L 1000 600 L 0 600 Z" />
                    <path d="M0 450 Q 200 350 400 450 T 800 350 L 800 600 L 0 600 Z" fill="var(--color-agricultural-green)" opacity="0.05" />
                  </svg>
                </div>

                {/* AI Widgets overlay */}
                <div className="absolute top-8 right-8 flex flex-col gap-4">
                  <div className="bg-white/90 border border-text-muted rounded-xl p-5 shadow-lg backdrop-blur-sm min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 bg-harvest-gold rounded-full flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 008 0z" />
                        </svg>
                      </div>
                      <span className="text-deep-charcoal font-medium text-sm">Weather</span>
                    </div>
                  </div>
                  <div className="bg-white/90 border border-text-muted rounded-xl p-5 shadow-lg backdrop-blur-sm min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 bg-deep-forest rounded-full flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                      </div>
                      <span className="text-deep-charcoal font-medium text-sm">Crop Health</span>
                    </div>
                  </div>
                  <div className="bg-white/90 border border-text-muted rounded-xl p-5 shadow-lg backdrop-blur-sm min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 bg-harvest-gold rounded-full flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <span className="text-deep-charcoal font-medium text-sm">Nutrient Plan</span>
                    </div>
                  </div>
                  <div className="bg-white/90 border border-text-muted rounded-xl p-5 shadow-lg backdrop-blur-sm min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 bg-deep-forest rounded-full flex items-center justify-center">
                        <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v4m-1-4v-4m3 4v-4m-1-4v-2m3-4v2m3-4v-2m-3-4v2m-3-4v-2m-3 4v2m-3 4v-2m-3-4v2m-3 4v-2m3-4v2m3 4v2m-3 4v2m3-4v2m-3-4v2m-3 4v2m3-4v2m3 4v2m-3 4v2m-3-4v2m3-4v2m3 4v2m-3 4v2m3-4v2" />
                        </svg>
                      </div>
                      <span className="text-deep-charcoal font-medium text-sm">Farm Operations</span>
                    </div>
                  </div>
                </div>

                {/* Central AI badge */}
                <div className="absolute bottom-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
                  <div className="w-24 h-24 bg-white border-4 border-agricultural-green rounded-full flex items-center justify-center shadow-2xl relative">
                    <span className="text-deep-charcoal font-extrabold text-3xl">AI</span>
                    <div className="absolute -inset-1 border border-agricultural-green/30 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile hero image placeholder */}
            <div className="lg:hidden mt-8 animate-fade-in-up animate-delay-200 relative">
              <div className="w-full h-[300px] relative overflow-hidden rounded-xl bg-gradient-to-br from-agricultural-green/20 to-deep-forest/20 border border-text-muted flex items-center justify-center">
                <svg className="w-32 h-32 text-agricultural-green/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crops Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="section-header">
            <h2 className="text-deep-charcoal font-extrabold text-3xl md:text-4xl mb-4">Support for Multiple Crops</h2>
          </div>

          <div className="grid md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "Grapes", color: "bg-purple-100 text-purple-700" },
              { name: "Pomegranate", color: "bg-red-100 text-red-700" },
              { name: "Sugarcane", color: "bg-green-100 text-green-700" },
              { name: "Tomato", color: "bg-red-100 text-red-700" },
              { name: "Onion", color: "bg-purple-100 text-purple-700" },
              { name: "Soybean", color: "bg-yellow-100 text-yellow-700" },
              { name: "Cotton", color: "bg-white text-gray-700" },
            ].map((crop, idx) => (
              <div key={crop.name} className="bg-warm-ivory border border-text-muted rounded-xl p-6 text-center group hover:shadow-md transition-shadow">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 ${crop.color} shadow-sm group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12l5 5L19 2" />
                  </svg>
                </div>
                <h3 className="text-deep-charcoal font-bold text-sm mb-1">{crop.name}</h3>
              </div>
            ))}
            <div className="bg-warm-ivory border border-text-muted rounded-xl p-6 text-center group hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 bg-text-muted text-white shadow-sm group-hover:scale-110 transition-transform">
                <span className="text-sm font-bold">+</span>
              </div>
              <h3 className="text-deep-charcoal font-bold text-sm mb-1">And Many More</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-warm-ivory">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white border border-text-muted rounded-xl p-8 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-agricultural-green/10 rounded-lg flex items-center justify-center mx-auto mb-6 text-agricultural-green">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-lg mb-3">Higher Productivity</h3>
              <p className="text-text-muted text-sm">Right advice at the right time</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-agricultural-green/10 rounded-lg flex items-center justify-center mx-auto mb-6 text-agricultural-green">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-lg mb-3">Lower Input Cost</h3>
              <p className="text-text-muted text-sm">Optimized fertilizer &amp; spray plan</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-agricultural-green/10 rounded-lg flex items-center justify-center mx-auto mb-6 text-agricultural-green">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-lg mb-3">Healthier Crops</h3>
              <p className="text-text-muted text-sm">Early problem detection &amp; guidance</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-agricultural-green/10 rounded-lg flex items-center justify-center mx-auto mb-6 text-agricultural-green">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 2v18m0 0v-8a6 6 0 0112 0v8m0 0L9 20m12 0l-3-3m-3 3m9-13V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l-4-4m11 4H3" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-lg mb-3">Better Profitability</h3>
              <p className="text-text-muted text-sm">Data-driven and expert-backed farming</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="bg-gradient-to-b from-deep-forest to-[#0e3528] text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <div className="w-8 h-8 bg-agricultural-green rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="font-extrabold text-lg tracking-tight">Kisan Mitra AI</span>
              </div>
              <p className="text-agricultural-green/30 text-sm">Farm • Learn • Grow</p>
            </div>
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-2 text-agricultural-green/40 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 008 0z" />
                </svg>
                <span className="font-medium">Farmers Supported</span>
              </div>
              <div className="flex items-center gap-2 text-agricultural-green/40 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <span className="font-medium">Multiple Crops</span>
              </div>
              <div className="flex items-center gap-2 text-agricultural-green/40 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-medium">Regions (Maharashtra)</span>
              </div>
              <div className="flex items-center gap-2 text-agricultural-green/40 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="font-medium">AI + Expert Guidance</span>
              </div>
            </div>
          </div>
          <div className="border-t border-agricultural-green/30 pt-8 text-center">
            <p className="text-agricultural-green/40 text-xs">© 2026 Kisan Mitra AI. All rights reserved.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
