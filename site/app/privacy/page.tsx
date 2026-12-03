import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Privacy Policy | Kisan Mitra AI',
  description: 'Kisan Mitra AI privacy policy. Draft pending owner and legal review.',
};

export default function PrivacyPage() {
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Privacy Policy</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Your privacy matters to us. Learn how we collect, use, and protect your information.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-warm-ivory border border-text-muted rounded-xl p-8 md:p-12 animate-fade-in-up">
            <h2 className="text-deep-charcoal font-bold text-2xl mb-6">Privacy Policy</h2>
            <p className="text-text-muted text-sm mb-4">Last updated: December 2026</p>
            <div className="bg-warm-ivory border border-text-muted rounded-lg p-4 mb-6 text-sm text-text-muted">
              <strong>Note:</strong> This privacy policy is a draft and requires owner review and approval before publication.
            </div>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Kisan Mitra AI ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">1. Information We Collect</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              We may collect personal information such as your name, email address, phone number, location, and farm plot details when you register or use our services.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">2. How We Use Your Information</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              We use your information to provide and improve our services, send agricultural advisories, weather alerts, and communicate with you about your account.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">3. Data Sharing</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              We do not sell your personal data. We may share information with trusted partners (agricultural shops, consultants) only with your consent.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">4. Your Rights</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-4">
              You have the right to access, correct, or delete your personal information. Use the official contact channels published on our Contact page to exercise these rights.
            </p>
            <h3 className="text-deep-charcoal font-bold text-lg mb-3">5. Contact Us</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              If you have questions about this Privacy Policy, use the official contact channels published on our Contact page.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
