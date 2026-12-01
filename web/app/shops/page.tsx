import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function ShopsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="py-24 bg-[#174C38]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight">Agricultural Shops</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto">
            Find trusted agricultural input shops near you. Seeds, fertilisers, equipment, and more. Shop directory coming soon.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-12">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-[#34785A]/30 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 10v10a2 2 0 002 2h12a2 2 0 002-2V10M3 10L12 3l9 7M12 3v18m-8-8L4 3m0 0L4 13m0 0l8-5 8 5M4 13l8-5" />
              </svg>
              <h2 className="text-[#202923] font-bold text-2xl mb-3">Shop Directory</h2>
              <p className="text-[#526e5a] text-sm mb-6">Agricultural input shops will be listed here. This section is under development.</p>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#174C38] text-[#FFFFFF] font-bold rounded-lg text-sm hover:bg-[#0e3528] transition-colors">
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
