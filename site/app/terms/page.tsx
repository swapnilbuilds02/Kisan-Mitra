import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Terms and Conditions | Kisan Mitra AI',
  description: 'Kisan Mitra AI terms and conditions. Draft pending owner and legal review.',
};

export default function TermsPage() {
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Terms and Conditions</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Please read these terms carefully before using Kisan Mitra AI.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-warm-ivory border border-text-muted rounded-xl p-8 md:p-12 animate-fade-in-up">
            <h2 className="text-deep-charcoal font-bold text-2xl mb-6">Terms and Conditions</h2>
            <p className="text-text-muted text-sm mb-4">Last updated: December 2026</p>
            <div className="bg-warm-ivory border border-text-muted rounded-lg p-4 mb-6 text-sm text-text-muted">
              <strong>Note:</strong> These terms are a draft and require owner review and approval before publication.
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Welcome to Kisan Mitra AI. These terms govern your use of our website and services. By accessing or using our platform, you agree to these terms.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">1. Acceptance of Terms</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              By using Kisan Mitra AI, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">2. Use of Services</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              Our services are intended for farmers and agricultural professionals. You must provide accurate information when registering.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">3. Agricultural Advisory Disclaimer</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              The crop advisories and recommendations provided by Kisan Mitra AI are for informational purposes only. They do not replace professional agricultural advice. Always consult a qualified expert before making farming decisions.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">4. Account Responsibility</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">5. Termination</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              We may suspend or terminate your account at our discretion if you violate these terms.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">6. Contact Us</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              For questions about these Terms, use the official contact channels published on our Contact page.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
