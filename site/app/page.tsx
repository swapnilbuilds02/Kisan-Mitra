import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

const heroChips = [
  {
    label: "AI Advisory",
    path: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    label: "Weather Updates",
    path: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 008 0z",
  },
  {
    label: "Crop Planner",
    path: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    label: "Expert Support",
    path: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

const crops = ["Grapes", "Pomegranate", "Sugarcane", "Tomato", "Onion", "Soybean", "Cotton"];

const benefits = [
  {
    title: "Higher Productivity",
    description: "Right advice at the right time",
    path: "M3 17l6-6 4 4 8-8",
  },
  {
    title: "Lower Input Cost",
    description: "Optimized fertilizer & spray plan",
    path: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Healthier Crops",
    description: "Early problem detection & guidance",
    path: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  },
  {
    title: "Better Profitability",
    description: "Data-driven and expert-backed farming",
    path: "M3 3v18h18M7 15l4-4 3 3 5-6",
  },
];

const trustItems = [
  {
    label: "Farmers Supported",
    path: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 008 0z",
  },
  {
    label: "Multiple Crops",
    path: "M5 12l5 5L19 2",
  },
  {
    label: "Regions (Maharashtra)",
    path: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    label: "AI + Expert Guidance",
    path: "M13 10V3L4 14h7v7l9-11h-7z",
  },
];

const heroWidgets = [
  { label: "Crop Health", path: "M5 12l5 5L19 2", position: "top-6 left-6" },
  { label: "Weather", path: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 008 0z", position: "top-6 right-6" },
  { label: "Farm Operations", path: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", position: "bottom-6 left-6" },
  { label: "Nutrient Plan", path: "M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z", position: "bottom-6 right-6" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-warm-ivory">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="text-center lg:text-left animate-fade-in-up animate-delay-100">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-agricultural-green/10 text-agricultural-green text-xs font-semibold tracking-wide uppercase mb-6">
                Kisan Mitra AI
              </div>
              <h1 className="text-deep-charcoal font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 tracking-tight">
                Your AI Partner for{" "}
                <br />
                Smarter &amp; More{" "}
                <br />
                <span className="text-agricultural-green">Profitable Farming</span>
              </h1>
              <p className="text-text-muted text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                Kisan Mitra AI is an intelligent agricultural platform that gives personalized crop guidance, weather updates, operation planning and expert support — all in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/farmer-services"
                  className="inline-flex items-center justify-center gap-3 px-9 py-4.5 bg-agricultural-green text-white font-bold rounded-xl text-lg hover:bg-[#2a5d48] transition-colors shadow-lg hover:shadow-glow"
                >
                  Get Started Free <span className="text-xs">→</span>
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center justify-center gap-3 px-9 py-4.5 border-2 border-agricultural-green text-agricultural-green font-bold rounded-xl text-lg hover:bg-agricultural-green hover:text-white transition-colors"
                >
                  <span className="w-4 h-4 flex-shrink-0">▶</span> Learn More
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {heroChips.map((chip, index) => (
                  <div
                    key={chip.label}
                    className={`flex items-center gap-2 px-2 lg:px-3 ${
                      index > 0 ? "lg:border-l lg:border-text-muted" : ""
                    }`}
                  >
                    <svg className="w-5 h-5 text-agricultural-green flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={chip.path} />
                    </svg>
                    <span className="text-sm font-medium text-deep-charcoal whitespace-nowrap">{chip.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual (licensed photography pending; abstract panel used instead) */}
            <div className="hidden lg:block animate-fade-in-up animate-delay-200">
              <div className="hero-image-placeholder relative h-[500px]">
                <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 w-full h-full text-agricultural-green/20" aria-hidden="true">
                  <path d="M0 420 Q 250 220 500 420 T 1000 220 L 1000 600 L 0 600 Z" fill="currentColor" opacity="0.35" />
                  <path d="M0 480 Q 220 360 440 480 T 880 380 L 880 600 L 0 600 Z" fill="currentColor" opacity="0.55" />
                  <circle cx="780" cy="130" r="46" fill="#C5A451" opacity="0.55" />
                </svg>

                {heroWidgets.map((widget) => (
                  <div
                    key={widget.label}
                    className={`absolute ${widget.position} z-10 w-40 bg-white/90 border border-text-muted rounded-xl p-4 shadow-lg backdrop-blur-sm`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-agricultural-green/10 text-agricultural-green flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={widget.path} />
                        </svg>
                      </span>
                      <span className="text-deep-charcoal font-medium text-sm whitespace-nowrap">{widget.label}</span>
                    </div>
                  </div>
                ))}

                <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white border-4 border-agricultural-green rounded-full flex items-center justify-center shadow-2xl">
                  <span className="text-deep-charcoal font-extrabold text-3xl">AI</span>
                  <span className="absolute -inset-1 border border-agricultural-green/30 rounded-full animate-pulse" />
                </div>
              </div>
            </div>

            <div className="lg:hidden mt-8 animate-fade-in-up animate-delay-200">
              <div className="w-full h-[300px] relative overflow-hidden rounded-xl bg-gradient-to-br from-agricultural-green/20 to-deep-forest/20 border border-text-muted flex items-center justify-center">
                <svg className="w-32 h-32 text-agricultural-green/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crops */}
      <section className="py-16 bg-white border-t border-text-muted/30">
        <div className="container mx-auto px-6">
          <div className="mb-8">
            <h2 className="text-deep-charcoal font-extrabold text-3xl md:text-4xl leading-tight">
              Support for
              <br />
              Multiple Crops
            </h2>
            <div className="w-24 h-1 bg-harvest-gold mt-4" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {crops.map((crop) => (
              <Link
                key={crop}
                href="/crops"
                className="group relative h-32 rounded-xl overflow-hidden bg-deep-forest text-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-end p-4"
              >
                <svg className="absolute right-0 top-0 w-20 h-20 text-white opacity-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12l5 5L19 2" />
                </svg>
                <span className="relative font-bold text-sm">{crop}</span>
              </Link>
            ))}
            <Link
              href="/crops"
              className="h-32 rounded-xl bg-warm-ivory border border-text-muted flex flex-col items-center justify-center gap-2 text-deep-forest hover:bg-white transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-agricultural-green text-white flex items-center justify-center text-xl font-bold">+</span>
              <span className="text-sm font-semibold">And Many More</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-14 bg-warm-ivory border-y border-text-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`flex items-start gap-4 ${index > 0 ? "lg:border-l lg:border-text-muted lg:pl-8" : ""}`}
              >
                <div className="w-12 h-12 rounded-xl bg-agricultural-green/10 text-agricultural-green flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={benefit.path} />
                  </svg>
                </div>
                <div>
                  <h3 className="text-deep-charcoal font-bold text-lg leading-snug mb-1">{benefit.title}</h3>
                  <p className="text-text-muted text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-deep-forest text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {trustItems.map((item, index) => (
              <div
                key={item.label}
                className={`flex items-center gap-4 ${index > 0 ? "lg:border-l lg:border-white/20 lg:pl-8" : ""}`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 text-harvest-gold flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.path} />
                  </svg>
                </div>
                <p className="font-semibold text-sm leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
