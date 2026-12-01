import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function CropsPage() {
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
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Supported Crops</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Kisan Mitra AI supports crop-specific advisories for the major crops grown across India.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="text-[#202923] font-extrabold text-3xl md:text-4xl mb-8">Crop-by-crop guidance</h2>
          </div>
          <div className="grid md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: "Grapes", region: "Maharashtra, Karnataka, Tamil Nadu", season: "Year-round" },
              { name: "Cotton", region: "Gujarat, Maharashtra, Telangana", season: "Kharif (May–October)" },
              { name: "Sugarcane", region: "Uttar Pradesh, Maharashtra, Karnataka", season: "Year-round" },
              { name: "Rice", region: "West Bengal, Punjab, Andhra Pradesh", season: "Kharif & Rabi" },
              { name: "Wheat", region: "Punjab, Haryana, Uttar Pradesh", season: "Rabi (October–March)" },
              { name: "Mango", region: "Uttar Pradesh, Andhra Pradesh, Karnataka", season: "Summer (March–June)" },
              { name: "Onion", region: "Maharashtra, Karnataka, Gujarat", season: "Multiple seasons" },
              { name: "Tomato", region: "Karnataka, Andhra Pradesh, Madhya Pradesh", season: "Year-round" },
            ].map((crop, idx) => (
              <div key={crop.name} className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-6 text-center hover:shadow-md transition-shadow group animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms` }}>
                <h3 className="text-[#202923] font-bold text-lg mb-2">{crop.name}</h3>
                <p className="text-[#526e5a] text-xs">{crop.region}</p>
                <p className="text-[#174C38] text-xs font-medium mt-2">{crop.season}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F7F2]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-[#202923] font-bold text-3xl mb-6">Need a crop not listed?</h2>
            <p className="text-[#526e5a] text-lg mb-8">We're continuously adding new crops. Contact us to request support for your crop.</p>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#174C38] text-[#FFFFFF] font-bold rounded-xl text-lg hover:bg-[#0e3528] transition-all shadow-lg hover:shadow-glow">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
