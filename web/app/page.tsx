import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="relative overflow-hidden gradient-hero py-24 md:py-36">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(197, 164, 81, 0.2) 0%, transparent 50%)' }} />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full bottom-0 text-[#34785A]/20">
            <path d="M0 100 C 20 0 50 0 100 100 V 100 Z" />
          </svg>
        </div>
        <div className="container mx-auto px-4 position-relative">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center pt-4 pb-16">
            <div className="text-center lg:text-left animate-fade-in-up">
              <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#34785A]/20 text-[#C5A451] text-xs font-semibold tracking-wide uppercase mb-6 animate-fade-in animate-delay-100">
                Kisan Mitra AI
              </span>
              <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-6xl lg:text-7xl leading-tight mb-8 tracking-tight animate-fade-in-up animate-delay-200">
                Grow Smarter with<br />
                <span className="text-[#C5A451] font-extrabold">Kisan Mitra AI</span>
              </h1>
              <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-xl lg:max-w-none mx-auto lg:mx-0 mb-10 leading-relaxed animate-fade-in-up animate-delay-300">
                AI-powered farming intelligence for Indian farmers. Plot advisories, weather alerts, crop health monitoring, and expert guidance — all in your language.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start animate-fade-in-up animate-delay-400">
                <Link href="/farmer-services" className="inline-flex items-center justify-center gap-2.5 px-9 py-4.5 bg-[#C5A451] text-[#202923] font-bold rounded-xl text-lg hover:bg-[#b08f42] transition-all shadow-lg hover:shadow-glow">
                  Get Started for Free
                </Link>
                <Link href="/features" className="inline-flex items-center justify-center gap-2.5 px-9 py-4.5 border-2 border-[#FFFFFF]/30 text-[#FFFFFF] font-bold rounded-xl text-lg hover:bg-[#FFFFFF]/10 transition-all">
                  Explore Features
                </Link>
              </div>
            </div>
            <div className="hidden lg:block animate-fade-in-up animate-delay-500">
              <div className="hero-image-placeholder h-[500px] w-full flex items-center justify-center animate-float relative">
                <div className="relative z-10">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 bg-[#C5A451]/20 rounded-full flex items-center justify-center text-[#C5A451] border border-[#C5A451]/30">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#34785A] animate-pulse" />
                      <span className="text-[#FFFFFF]/90 text-sm font-medium">Live: Plot monitoring active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="text-[#202923] font-extrabold text-3xl md:text-4xl mb-4">Everything your farm needs</h2>
            <p className="text-[#526e5a] text-lg max-w-3xl mx-auto">From soil to harvest, Kisan Mitra AI gives you the tools to make better decisions every season.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="feature-card card-premium p-8 animate-fade-in-up animate-delay-100">
              <div className="w-12 h-12 bg-[#174C38]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#174C38] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#174C38] group-hover:text-[#FFFFFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-[#202923] font-bold text-xl mb-3">Plot Management</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Register and monitor your farm plots with location, area, and crop details.</p>
            </div>
            <div className="feature-card card-premium p-8 animate-fade-in-up animate-delay-200">
              <div className="w-12 h-12 bg-[#174C38]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#174C38] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#174C38] group-hover:text-[#FFFFFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[#202923] font-bold text-xl mb-3">Weather & Alerts</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Hyperlocal weather forecasts and severe weather alerts for your region.</p>
            </div>
            <div className="feature-card card-premium p-8 animate-fade-in-up animate-delay-300">
              <div className="w-12 h-12 bg-[#174C38]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#174C38] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#174C38] group-hover:text-[#FFFFFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-[#202923] font-bold text-xl mb-3">Crop Advisory</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Personalised crop guidance based on your plot, season, and local conditions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F7F2]">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="text-[#202923] font-extrabold text-3xl md:text-4xl mb-4">Why Kisan Mitra AI</h2>
            <p className="text-[#526e5a] text-lg max-w-3xl mx-auto">Built for Indian farmers, with practical tools for every stage of cultivation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8 hover:shadow-md transition-shadow group animate-fade-in-up animate-delay-100">
              <div className="w-12 h-12 bg-[#174C38]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#174C38] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#174C38] group-hover:text-[#FFFFFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[#202923] font-bold text-xl mb-3">Plot-level intelligence</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Register your plots and get personalised advisories based on your location, crop, and season.</p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8 hover:shadow-md transition-shadow group animate-fade-in-up animate-delay-200">
              <div className="w-12 h-12 bg-[#174C38]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#174C38] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#174C38] group-hover:text-[#FFFFFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[#202923] font-bold text-xl mb-3">AI farming assistant</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Ask questions in your language and get practical, season-appropriate farming guidance.</p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8 hover:shadow-md transition-shadow group animate-fade-in-up animate-delay-300">
              <div className="w-12 h-12 bg-[#174C38]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#174C38] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#174C38] group-hover:text-[#FFFFFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-[#202923] font-bold text-xl mb-3">Weather & alerts</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Stay informed with weather forecasts and alerts relevant to your farming region.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-[#202923] font-extrabold text-3xl md:text-4xl mb-6 animate-fade-in-up">Ready to grow smarter?</h2>
            <p className="text-[#526e5a] text-lg mb-10 animate-fade-in-up animate-delay-100">Start using Kisan Mitra AI today. Free for farmers — no credit card required.</p>
            <Link href="/farmer-services" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#174C38] text-[#FFFFFF] font-bold rounded-xl text-lg hover:bg-[#0e3528] transition-all shadow-lg hover:shadow-glow animate-fade-in-up animate-delay-200">
              Start for Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
