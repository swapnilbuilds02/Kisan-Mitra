import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'About Us | Kisan Mitra AI',
  description: "Learn about Kisan Mitra AI's mission to give Indian farmers personalized crop guidance, weather updates and expert support.",
};

export default function AboutPage() {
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">About Kisan Mitra AI</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Kisan Mitra AI is an AI-powered farming intelligence platform built for Indian farmers. Our mission is to make expert agricultural guidance accessible to every farmer, helping them grow better crops, reduce costs, and make smarter decisions every season.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-deep-charcoal font-bold text-3xl mb-8">Our Mission</h2>
            <div className="space-y-8">
              <div className="flex gap-6 animate-fade-in-up animate-delay-100">
                <div className="flex-shrink-0 w-12 h-12 bg-warm-ivory rounded-xl flex items-center justify-center text-deep-forest font-bold text-xl">1</div>
                <div>
                  <h3 className="text-deep-charcoal font-bold text-xl mb-2">Accessible Intelligence</h3>
                  <p className="text-text-muted leading-relaxed">We bring AI-powered crop advisories, weather insights, and farming knowledge to farmers everywhere — no complex setup required.</p>
                </div>
              </div>
              <div className="flex gap-6 animate-fade-in-up animate-delay-200">
                <div className="flex-shrink-0 w-12 h-12 bg-warm-ivory rounded-xl flex items-center justify-center text-deep-forest font-bold text-xl">2</div>
                <div>
                  <h3 className="text-deep-charcoal font-bold text-xl mb-2">Farmer First</h3>
                  <p className="text-text-muted leading-relaxed">Every feature is designed with the farmer in mind. Simple interfaces, bilingual support, and practical recommendations you can use in the field.</p>
                </div>
              </div>
              <div className="flex gap-6 animate-fade-in-up animate-delay-300">
                <div className="flex-shrink-0 w-12 h-12 bg-warm-ivory rounded-xl flex items-center justify-center text-deep-forest font-bold text-xl">3</div>
                <div>
                  <h3 className="text-deep-charcoal font-bold text-xl mb-2">Trusted Partnerships</h3>
                  <p className="text-text-muted leading-relaxed">We connect farmers with agricultural shops, agricultural consultants, and a supportive ecosystem to help them succeed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-warm-ivory">
        <div className="container mx-auto px-6">
          <div className="section-header">
            <h2 className="text-deep-charcoal font-extrabold text-3xl mb-6">Our Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-text-muted rounded-xl p-8 animate-fade-in-up animate-delay-100">
              <h3 className="text-deep-charcoal font-bold text-lg mb-3">Transparency</h3>
              <p className="text-text-muted text-sm">Clear pricing, honest recommendations, and no hidden costs.</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 animate-fade-in-up animate-delay-200">
              <h3 className="text-deep-charcoal font-bold text-lg mb-3">Privacy</h3>
              <p className="text-text-muted text-sm">Your farm data belongs to you. Our Privacy Policy explains how we handle it.</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 animate-fade-in-up animate-delay-300">
              <h3 className="text-deep-charcoal font-bold text-lg mb-3">Sustainability</h3>
              <p className="text-text-muted text-sm">Promoting farming practices that protect the land for future generations.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
