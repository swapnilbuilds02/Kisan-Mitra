import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Agricultural Ecosystem | Kisan Mitra AI',
  description: 'Explore the Kisan Mitra AI agricultural ecosystem connecting farmers, shops, consultants and knowledge resources.',
};

export default function EcosystemPage() {
  const partners = [
    { name: "Agricultural Shops", description: "Local seed, fertiliser, and equipment suppliers." },
    { name: "Agricultural Consultants", description: "Agriculture experts for personalised guidance." },
    { name: "Cooperative Societies", description: "Farmer producer organisations and cooperatives." },
    { name: "Research Institutions", description: "Agricultural universities and research centres." },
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Agricultural Ecosystem</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Kisan Mitra AI connects farmers with the agricultural ecosystem — from input suppliers to expert consultants and research institutions.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {partners.map((p) => (
              <div key={p.name} className="bg-warm-ivory border border-text-muted rounded-xl p-8 text-center animate-fade-in-up">
                <h3 className="text-deep-charcoal font-bold text-lg mb-2">{p.name}</h3>
                <p className="text-text-muted text-sm">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-warm-ivory">
        <div className="container mx-auto px-6">
          <h2 className="text-deep-charcoal font-bold text-3xl mb-8">How the ecosystem works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-text-muted rounded-xl p-8 animate-fade-in-up animate-delay-100">
              <h3 className="text-deep-charcoal font-bold text-xl mb-4">1. Register your farm</h3>
              <p className="text-text-muted text-sm leading-relaxed">Create your farmer profile and register your plots with location and crop details.</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 animate-fade-in-up animate-delay-200">
              <h3 className="text-deep-charcoal font-bold text-xl mb-4">2. Get connected</h3>
              <p className="text-text-muted text-sm leading-relaxed">Find nearby agricultural shops, agricultural consultants, and cooperatives.</p>
            </div>
            <div className="bg-white border border-text-muted rounded-xl p-8 animate-fade-in-up animate-delay-300">
              <h3 className="text-deep-charcoal font-bold text-xl mb-4">3. Grow together</h3>
              <p className="text-text-muted text-sm leading-relaxed">Get advisories, buy inputs, and consult experts — all from one platform.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
