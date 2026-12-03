import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Subscription Plans | Kisan Mitra AI',
  description: 'Kisan Mitra AI subscription plans for farmers, farmer groups and cooperatives. Free to start.',
};

export default function PlansPage() {
  const plans = [
    { name: "Free", price: "Free", description: "For farmers getting started", features: ["Basic plot management", "Weather alerts", "Crop advisory (limited)", "AI assistant chat (limited)"] },
    { name: "Pro", price: "Contact us", description: "For serious farmers — pricing to be confirmed", features: ["Unlimited plot management", "Advanced weather alerts", "Unlimited crop advisory", "AI assistant chat", "Spray management", "Irrigation planning", "Reports & analytics"] },
    { name: "Enterprise", price: "Contact us", description: "For farmer groups & cooperatives — pricing to be confirmed", features: ["Everything in Pro", "Multi-user access", "Dedicated consultant", "Bulk shop ordering", "Custom integrations"] },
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Subscription Plans</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Simple, transparent pricing for farmers. Start free and upgrade when you're ready. Pro and Enterprise pricing to be confirmed.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div key={plan.name} className={`bg-white border border-text-muted rounded-xl p-8 ${plan.name === "Pro" ? "border-2 border-deep-forest shadow-lg" : ""} relative animate-fade-in-up`}>
                {plan.name === "Pro" && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-harvest-gold text-deep-charcoal text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
                )}
                <h3 className="text-deep-charcoal font-bold text-2xl mb-2">{plan.name}</h3>
                <div className="text-4xl font-extrabold text-deep-forest mb-2">{plan.price}</div>
                <p className="text-text-muted text-sm mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-text-muted">
                      <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-agricultural-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.name === "Free" ? "/farmer-services" : "/contact"}
                  className={`w-full inline-flex items-center justify-center gap-3 px-6 py-3 font-bold rounded-lg text-center transition-all ${
                    plan.name === "Pro"
                      ? "bg-deep-forest text-white hover:bg-[#0e3528] shadow-lg hover:shadow-glow"
                      : "bg-warm-ivory text-deep-charcoal hover:bg-white"
                  }`}
                >
                  {plan.name === "Free" ? "Get Started Free" : "Choose Plan"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
