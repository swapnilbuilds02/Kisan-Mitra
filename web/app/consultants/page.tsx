import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function ConsultantsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="py-24 bg-[#174C38]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight">Agricultural Consultants</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto">
            Connect with certified agricultural experts for personalised guidance on your farm. Consultant directory coming soon.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-12">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-[#34785A]/30 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <h2 className="text-[#202923] font-bold text-2xl mb-3">Consultant Directory</h2>
              <p className="text-[#526e5a] text-sm mb-6">Certified agricultural consultants will be listed here. This section is under development.</p>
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
