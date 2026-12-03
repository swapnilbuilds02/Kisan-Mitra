import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Agricultural Shops | Kisan Mitra AI',
  description: 'Find agricultural input shops for seeds, fertilisers, equipment and more. Shop directory coming soon.',
};

export default function ShopsPage() {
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Agricultural Shops</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Find trusted agricultural input shops near you. Seeds, fertilisers, equipment, and more. Shop directory coming soon.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-warm-ivory border border-text-muted rounded-xl p-12 animate-fade-in-up">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-agricultural-green/30 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 10v10a2 2 0 002 2h12a2 2 0 002-2V10M3 10L12 3l9 7M12 3v18m-8-8L4 3m0 0L4 13m0 0l8-5 8 5M4 13l8-5" />
              </svg>
              <h2 className="text-deep-charcoal font-bold text-2xl mb-3">Shop Directory</h2>
              <p className="text-text-muted text-sm mb-6">Agricultural input shops will be listed here. This section is under development.</p>
              <Link href="/contact" className="inline-flex items-center justify-center gap-3 px-6 py-3 bg-deep-forest text-white font-bold rounded-lg text-sm hover:bg-[#0e3528] transition-all shadow-lg hover:shadow-glow">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
