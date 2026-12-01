import Header from "@/components/header";
import Footer from "@/components/footer";

export default function TermsPage() {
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
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Terms and Conditions</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Please read these terms carefully before using Kisan Mitra AI.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-8 md:p-12 animate-fade-in-up">
            <h2 className="text-[#202923] font-bold text-2xl mb-6">Terms and Conditions</h2>
            <p className="text-[#526e5a] text-sm mb-4">Last updated: December 2026</p>
            <div className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-lg p-4 mb-6 text-sm text-[#526e5a]">
              <strong>Note:</strong> These terms are a draft and require owner review and approval before publication.
            </div>
            <p className="text-[#526e5a] text-sm leading-relaxed mb-6">
              Welcome to Kisan Mitra AI. These terms govern your use of our website and services. By accessing or using our platform, you agree to these terms.
            </p>
            <h3 className="text-[#202923] font-bold text-lg mb-3">1. Acceptance of Terms</h3>
            <p className="text-[#526e5a] text-sm leading-relaxed mb-4">
              By using Kisan Mitra AI, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.
            </p>
            <h3 className="text-[#202923] font-bold text-lg mb-3">2. Use of Services</h3>
            <p className="text-[#526e5a] text-sm leading-relaxed mb-4">
              Our services are intended for farmers and agricultural professionals. You must provide accurate information when registering.
            </p>
            <h3 className="text-[#202923] font-bold text-lg mb-3">3. Agricultural Advisory Disclaimer</h3>
            <p className="text-[#526e5a] text-sm leading-relaxed mb-4">
              The crop advisories and recommendations provided by Kisan Mitra AI are for informational purposes only. They do not replace professional agricultural advice. Always consult a qualified expert before making farming decisions.
            </p>
            <h3 className="text-[#202923] font-bold text-lg mb-3">4. Account Responsibility</h3>
            <p className="text-[#526e5a] text-sm leading-relaxed mb-4">
              You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.
            </p>
            <h3 className="text-[#202923] font-bold text-lg mb-3">5. Termination</h3>
            <p className="text-[#526e5a] text-sm leading-relaxed mb-4">
              We may suspend or terminate your account at our discretion if you violate these terms.
            </p>
            <h3 className="text-[#202923] font-bold text-lg mb-3">6. Contact Us</h3>
            <p className="text-[#526e5a] text-sm leading-relaxed">
              For questions about these Terms, contact us at support@kisanmitra.ai.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
