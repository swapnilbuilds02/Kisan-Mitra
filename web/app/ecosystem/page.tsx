import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function EcosystemPage() {
  const partners = [
    { name: "Agricultural Shops", description: "Local seed, fertiliser, and equipment suppliers." },
    { name: "Certified Consultants", description: "Agriculture experts for personalised guidance." },
    { name: "Cooperative Societies", description: "Farmer producer organisations and cooperatives." },
    { name: "Research Institutions", description: "Agricultural universities and research centres." },
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="py-24 bg-[#174C38]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight">Agricultural Ecosystem</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto">
            Kisan Mitra AI connects farmers with the agricultural ecosystem — from input suppliers to expert consultants and research institutions.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((p) => (
              <div key={p.name} className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-8 text-center">
                <h3 className="text-[#202923] font-bold text-lg mb-2">{p.name}</h3>
                <p className="text-[#526e5a] text-sm">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F7F2]">
        <div className="container mx-auto px-4">
          <h2 className="text-[#202923] font-bold text-3xl mb-8">How the ecosystem works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8">
              <h3 className="text-[#202923] font-bold text-xl mb-4">1. Register your farm</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Create your farmer profile and register your plots with location and crop details.</p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8">
              <h3 className="text-[#202923] font-bold text-xl mb-4">2. Get connected</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Find nearby agricultural shops, certified consultants, and cooperatives.</p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8">
              <h3 className="text-[#202923] font-bold text-xl mb-4">3. Grow together</h3>
              <p className="text-[#526e5a] text-sm leading-relaxed">Get advisories, buy inputs, and consult experts — all from one platform.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
