import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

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
          <h1 className="text-white font-extrabold text-4xl md\:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Contact Us</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Have questions about Kisan Mitra AI? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md\:grid-cols-2 gap-12">
            <div className="space-y-8 animate-fade-in-up animate-delay-100">
              <div>
                <h2 className="text-deep-charcoal font-bold text-3xl mb-6">Get in touch</h2>
                <p className="text-text-muted text-lg mb-6">
                  Whether you're a farmer, shop owner, consultant, or organization — we're here to help.
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-warm-ivory rounded-lg flex items-center justify-center text-deep-forest flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-deep-charcoal font-medium mb-1">Email</p>
                    <p className="text-text-muted text-sm">support@kisanmitra.ai</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-warm-ivory rounded-lg flex items-center justify-center text-deep-forest flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 011 1.168l5.215 8.215a1 1 0 01-1.168 1.527L17.81 17.773a2 2 0 01-1.116 1.43l-2.33 1.165a3 3 0 01-3.414 0l-2.33-1.165a2 2 0 01-1.116-1.43l-5.215-8.215a1 1 0 011-1.168l5.215-8.215a1 1 0 011.168-1.168H13a2 2 0 012 2v1z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-deep-charcoal font-medium mb-1">Phone</p>
                    <p className="text-text-muted text-sm">+91 90000 00000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-warm-ivory rounded-lg flex items-center justify-center text-deep-forest flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-deep-charcoal font-medium mb-1">Office</p>
                    <p className="text-text-muted text-sm">Pune, Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-warm-ivory border border-text-muted rounded-xl p-8 animate-fade-in-up animate-delay-200">
              <form className="space-y-4">
                <div>
                  <label className="block text-deep-charcoal font-medium text-sm mb-2">Your Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-white border border-[#b9cbbd] rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-forest" required />
                </div>
                <div>
                  <label className="block text-deep-charcoal font-medium text-sm mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-white border border-[#b9cbbd] rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-forest" required />
                </div>
                <div>
                  <label className="block text-deep-charcoal font-medium text-sm mb-2">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-white border border-[#b9cbbd] rounded-lg focus:outline-none focus:ring-2 focus:ring-deep-forest" required></textarea>
                </div>
                <button type="submit" className="w-full bg-deep-forest text-white font-bold py-3 rounded-lg text-lg hover:bg-[#0e3528] transition-all shadow-lg hover:shadow-glow">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
