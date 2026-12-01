import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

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

      <section className="py-24 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full text-[#34785A]">
            <path d="M0 100 C 20 0 50 0 100 100 V 100 Z" />
          </svg>
        </div>
        <div className="container mx-auto px-4 text-center position-relative">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#34785A]/20 text-[#C5A451] text-xs font-semibold tracking-wide uppercase mb-6 animate-fade-in animate-delay-100">
            Kisan Mitra AI
          </span>
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Farmer Services</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Complete farming support platform designed for Indian farmers. All services are free to start.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-8 hover:shadow-md transition-shadow group animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-[#174C38]/10 rounded-lg flex items-center justify-center text-[#174C38] font-bold">
                    {idx + 1}
                  </div>
                  <h3 className="text-[#202923] font-bold text-lg">{service.title}</h3>
                </div>
                <p className="text-[#526e5a] text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F7F2]">
        <div className="container mx-auto px-4">
          <div className="bg-[#174C38] rounded-xl p-8 md:p-12 text-center animate-fade-in-up">
            <h2 className="text-[#FFFFFF] font-bold text-3xl md:text-4xl mb-4">Start farming smarter today</h2>
            <p className="text-[#FFFFFF]/90 text-lg mb-8">Join thousands of farmers using Kisan Mitra AI.</p>
            <Link href="/login" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C5A451] text-[#202923] font-bold rounded-xl text-lg hover:bg-[#b08f42] transition-all shadow-lg hover:shadow-glow">
              Open Farmer Dashboard
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
