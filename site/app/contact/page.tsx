import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Contact Us | Kisan Mitra AI',
  description: 'Contact the Kisan Mitra AI team for questions, partnerships, support and pilot enquiries.',
};

export default function ContactPage() {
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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Contact Us</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Have questions about Kisan Mitra AI? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up animate-delay-100">
            <h2 className="text-deep-charcoal font-bold text-3xl mb-6">Official contact channels are being finalised</h2>
            <p className="text-text-muted text-lg mb-6">
              We are preparing owner-approved support email, phone and office details. They will be published on this page once confirmed.
            </p>
            <p className="text-text-muted text-lg mb-8">
              In the meantime, you can explore the platform and farmer services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/features" className="inline-flex items-center justify-center gap-3 px-8 py-3 bg-deep-forest text-white font-bold rounded-xl hover:bg-[#0e3528] transition-colors shadow-lg">
                Explore Features
              </Link>
              <Link href="/farmer-services" className="inline-flex items-center justify-center gap-3 px-8 py-3 border-2 border-deep-forest text-deep-forest font-bold rounded-xl hover:bg-deep-forest hover:text-white transition-colors">
                Farmer Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
