import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <section className="py-24 bg-[#174C38]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight">About Kisan Mitra AI</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto">
            Kisan Mitra AI is an AI-powered farming intelligence platform built for Indian farmers. Our mission is to make expert agricultural guidance accessible to every farmer, helping them grow better crops, reduce costs, and make smarter decisions every season.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[#202923] font-bold text-3xl md:text-4xl mb-8">Our Mission</h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-[#F7F7F2] rounded-xl flex items-center justify-center text-[#174C38] font-bold text-xl">1</div>
                <div>
                  <h3 className="text-[#202923] font-bold text-xl mb-2">Accessible Intelligence</h3>
                  <p className="text-[#526e5a] leading-relaxed">We bring AI-powered crop advisories, weather insights, and farming knowledge to farmers everywhere — no complex setup required.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-[#F7F7F2] rounded-xl flex items-center justify-center text-[#174C38] font-bold text-xl">2</div>
                <div>
                  <h3 className="text-[#202923] font-bold text-xl mb-2">Farmer First</h3>
                  <p className="text-[#526e5a] leading-relaxed">Every feature is designed with the farmer in mind. Simple interfaces, bilingual support, and practical recommendations you can use in the field.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-[#F7F7F2] rounded-xl flex items-center justify-center text-[#174C38] font-bold text-xl">3</div>
                <div>
                  <h3 className="text-[#202923] font-bold text-xl mb-2">Trusted Partnerships</h3>
                  <p className="text-[#526e5a] leading-relaxed">We connect farmers with agricultural shops, certified consultants, and a supportive ecosystem to help them succeed.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F7F2]">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="text-[#202923] font-extrabold text-3xl md:text-4xl mb-6">Our Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8">
              <h3 className="text-[#202923] font-bold text-lg mb-3">Transparency</h3>
              <p className="text-[#526e5a] text-sm">Clear pricing, honest recommendations, and no hidden costs.</p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8">
              <h3 className="text-[#202923] font-bold text-lg mb-3">Privacy</h3>
              <p className="text-[#526e5a] text-sm">Your farm data belongs to you. We never sell or share your information.</p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#d5e2d5] rounded-xl p-8">
              <h3 className="text-[#202923] font-bold text-lg mb-3">Sustainability</h3>
              <p className="text-[#526e5a] text-sm">Promoting farming practices that protect the land for future generations.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
