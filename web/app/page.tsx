import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-24 md:py-36">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full bottom-0 text-agricultural-green/20">
            <path d="M0 100 C 20 0 50 0 100 100 V 100 Z" />
          </svg>
        </div>
        <div className="container mx-auto px-6 position-relative">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center pt-8 pb-16">
            <div className="text-center lg:text-left animate-fade-in-up animate-delay-100">
              <span className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-agricultural-green/20 text-harvest-gold text-xs font-semibold tracking-wide uppercase mb-6">
                Kisan Mitra AI
              </span>
              <h1 className="text-white font-extrabold text-4xl md:text-6xl lg:text-7xl leading-tight mb-8 tracking-tight">
                Grow Smarter with<br />
                <span className="text-harvest-gold font-extrabold">Kisan Mitra AI</span>
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-xl lg:max-w-none mx-auto lg:mx-0 mb-10 leading-relaxed">
                AI-powered farming intelligence for Indian farmers. Plot advisories, weather alerts, crop health monitoring, and expert guidance — all in your language.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <Link href="/farmer-services" className="inline-flex items-center justify-center gap-3 px-9 py-4.5 bg-harvest-gold text-deep-charcoal font-bold rounded-xl text-lg hover:bg-[#b08f42] transition-colors shadow-lg hover:shadow-glow">
                  Get Started for Free
                </Link>
                <Link href="/features" className="inline-flex items-center justify-center gap-3 px-9 py-4.5 border-2 border-white/30 text-white font-bold rounded-xl text-lg hover:bg-white/10 transition-colors">
                  Explore Features
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-harvest-gold mb-1">25+</div>
                  <div className="text-xs text-white/80">Crop Types</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-harvest-gold mb-1">Free</div>
                  <div className="text-xs text-white/80">For Farmers</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <div className="text-2xl font-bold text-harvest-gold mb-1">24/7</div>
                  <div className="text-xs text-white/80">AI Assistant</div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block animate-fade-in-up animate-delay-200">
              <div className="hero-image-placeholder h-[500px] w-full flex items-center justify-center animate-float relative">
                <div className="absolute inset-0" aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-agricultural-green/30">
                    <path d="M0 60 Q 50 20 100 60 T 0 60" />
                  </svg>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-6">
                  <div className="w-24 h-24 bg-harvest-gold/20 rounded-full flex items-center justify-center text-harvest-gold border border-harvest-gold/30 shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-agricultural-green animate-pulse" />
                    <span className="text-white/90 text-sm font-medium">Live: Plot monitoring active</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 w-full max-w-xs">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-deep-forest/30 rounded-lg flex items-center justify-center text-deep-forest">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-white text-sm font-bold">Weather Alert</div>
                        <div className="text-white/80 text-xs">Heavy rain expected tomorrow</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 w-full max-w-xs">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-harvest-gold/30 rounded-lg flex items-center justify-center text-harvest-gold">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-white text-sm font-bold">Crop Advisory</div>
                        <div className="text-white/80 text-xs">Grape powdery mildew risk: Low</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="section-header">
            <h2 className="text-deep-charcoal font-extrabold text-3xl md:text-4xl mb-4">Everything your farm needs</h2>
            <p className="text-text-muted text-lg max-w-3xl mx-auto">From soil to harvest, Kisan Mitra AI gives you the tools to make better decisions every season.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="feature-card card-premium p-8">
              <div className="w-12 h-12 bg-deep-forest/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-forest transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-deep-forest group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-xl mb-3">Plot Management</h3>
              <p className="text-text-muted text-sm leading-relaxed">Register and monitor your farm plots with location, area, and crop details.</p>
            </div>
            <div className="feature-card card-premium p-8">
              <div className="w-12 h-12 bg-deep-forest/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-forest transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-deep-forest group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-xl mb-3">Weather & Alerts</h3>
              <p className="text-text-muted text-sm leading-relaxed">Hyperlocal weather forecasts and severe weather alerts for your region.</p>
            </div>
            <div className="feature-card card-premium p-8">
              <div className="w-12 h-12 bg-deep-forest/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-forest transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-deep-forest group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-xl mb-3">Crop Advisory</h3>
              <p className="text-text-muted text-sm leading-relaxed">Personalised crop guidance based on your plot, season, and local conditions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-warm-ivory">
        <div className="container mx-auto px-6">
          <div className="section-header">
            <h2 className="text-deep-charcoal font-extrabold text-3xl md:text-4xl mb-4">Why Kisan Mitra AI</h2>
            <p className="text-text-muted text-lg max-w-3xl mx-auto">Built for Indian farmers, with practical tools for every stage of cultivation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-text-muted rounded-xl p-8 hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-deep-forest/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-forest transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-deep-forest group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-xl mb-3">Plot-level intelligence</h3>
              <p className="text-text-muted text-sm leading-relaxed">Register your plots and get personalised advisories based on your location, crop, and season.</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-deep-forest/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-forest transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-deep-forest group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-xl mb-3">AI farming assistant</h3>
              <p className="text-text-muted text-sm leading-relaxed">Ask questions in your language and get practical, season-appropriate farming guidance.</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-deep-forest/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-deep-forest transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-deep-forest group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-deep-charcoal font-bold text-xl mb-3">Weather & alerts</h3>
              <p className="text-text-muted text-sm leading-relaxed">Stay informed with weather forecasts and alerts relevant to your farming region.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-deep-charcoal font-extrabold text-3xl md:text-4xl mb-6">Ready to grow smarter?</h2>
            <p className="text-text-muted text-lg mb-10">Start using Kisan Mitra AI today. Free for farmers — no credit card required.</p>
            <Link href="/farmer-services" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-deep-forest text-white font-bold rounded-xl text-lg hover:bg-[#0e3528] transition-colors shadow-lg hover:shadow-glow">
              Start for Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
