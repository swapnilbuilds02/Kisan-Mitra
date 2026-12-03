import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Farmer Services | Kisan Mitra AI',
  description: 'Personalized crop guidance, weather updates, operation planning and expert support for farmers.',
};

export default function FarmerServicesPage() {
  const services = [
    { title: "Farmer Dashboard", description: "Your central hub showing plot overview, weather alerts, pending tasks, and recent activity at a glance." },
    { title: "My Plots", description: "Register and manage all your farm plots. Track location, area, crop type, and season for each plot." },
    { title: "Crop Advisory", description: "Personalised crop guidance based on your plot data, season, and local weather conditions." },
    { title: "Spray Management", description: "Plan and track spray applications with safe dosage calculations and timing recommendations." },
    { title: "Irrigation Planning", description: "Smart irrigation schedules based on crop water needs, soil type, and weather forecasts." },
    { title: "Weather & Alerts", description: "Hyperlocal forecasts and severe weather warnings to help you plan farming activities." },
    { title: "Crop Health", description: "Monitor crop health with image analysis and get early warnings about pests and diseases." },
    { title: "AI Assistant", description: "Ask farming questions in your language and get instant, practical answers." },
    { title: "Crop Calendar", description: "Seasonal planting and harvesting calendar customised to your region and crops." },
    { title: "Farm Records", description: "Maintain records of all farm activities, expenses, inputs, and harvests in one place." },
    { title: "Reports & Analytics", description: "View yield reports, expense tracking, and productivity analytics across all your plots." },
    { title: "Knowledge Library", description: "Access articles, guides, and best practices on farming techniques and crop management." },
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Farmer Services</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Complete farming support platform designed for Indian farmers. All services are free to start.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="bg-warm-ivory border border-text-muted rounded-xl p-8 hover:shadow-md transition-shadow group animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-deep-forest/10 rounded-lg flex items-center justify-center text-deep-forest font-bold">
                    {idx + 1}
                  </div>
                  <h3 className="text-deep-charcoal font-bold text-lg">{service.title}</h3>
                </div>
                <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-warm-ivory">
        <div className="container mx-auto px-6">
          <div className="bg-deep-forest rounded-xl p-8 md:p-12 text-center animate-fade-in-up">
            <h2 className="text-white font-bold text-3xl md:text-4xl mb-4">Start farming smarter today</h2>
            <p className="text-white/90 text-lg mb-8">Join farmers using Kisan Mitra AI.</p>
            <Link href="/contact" className="inline-flex items-center justify-center gap-3 px-9 py-4.5 bg-harvest-gold text-deep-charcoal font-bold rounded-xl text-lg hover:bg-[#b08f42] transition-all shadow-lg hover:shadow-glow">
              Contact Us to Get Started
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
