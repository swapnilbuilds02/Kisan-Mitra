import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Features | Kisan Mitra AI',
  description: 'Discover Kisan Mitra AI features: crop advisory, weather, planning, spray management and expert support.',
};

export default function FeaturesPage() {
  const features = [
    {
      title: "Plot Management",
      description: "Register your farm plots with location, area, and crop details. Track each plot individually and get personalised insights.",
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
    },
    {
      title: "Weather & Alerts",
      description: "Hyperlocal weather forecasts and severe weather alerts for your region so you can plan farming activities confidently.",
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      title: "Crop Advisory",
      description: "AI-powered crop guidance based on your plot, season, and local conditions. Get recommendations for sowing, fertilising, and harvesting.",
      icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
    },
    {
      title: "Spray Management",
      description: "Track and plan spray applications with safe dosage guidance and timing recommendations for your crops.",
      icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z",
    },
    {
      title: "Irrigation Planning",
      description: "Smart irrigation scheduling based on weather, soil moisture, and crop water requirements.",
      icon: "M19 14H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v6a2 2 0 01-2 2zm0-12H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2z",
    },
    {
      title: "AI Assistant",
      description: "Ask farming questions in your own language and get instant, practical answers from our agricultural AI assistant.",
      icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="py-24 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-agricultural-green">
            <path d="M0 100 C 20 0 50 0 100 100 V 100 Z" />
          </svg>
        </div>
        <div className="container mx-auto px-6 text-center position-relative">
          <span className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-agricultural-green/20 text-harvest-gold text-xs font-semibold tracking-wide uppercase mb-6 animate-fade-in animate-delay-100">
            Kisan Mitra AI
          </span>
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Features</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Everything you need to manage your farm smarter. From plot registration to harvest planning, Kisan Mitra AI puts intelligent farming tools in your hands.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="feature-card card-premium p-8 animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="w-12 h-12 bg-deep-forest/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-forest transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-deep-forest group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-deep-charcoal font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-warm-ivory">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-deep-charcoal font-extrabold text-3xl mb-6">Ready to start?</h2>
            <p className="text-text-muted text-lg mb-8">Join farmers using Kisan Mitra AI to grow better crops.</p>
            <Link href="/farmer-services" className="inline-flex items-center justify-center gap-3 px-9 py-4.5 bg-deep-forest text-white font-bold rounded-xl text-lg hover:bg-[#0e3528] transition-all shadow-lg hover:shadow-glow">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
