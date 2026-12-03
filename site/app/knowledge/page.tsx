import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: 'Knowledge Centre | Kisan Mitra AI',
  description: 'Agricultural knowledge resources and practical guidance for Indian farmers from Kisan Mitra AI.',
};

export default function KnowledgePage() {
  const categories = [
    { name: "Crop Guides", count: "45+", description: "Step-by-step growing guides for major crops." },
    { name: "Pest & Disease", count: "30+", description: "Identification and management of common crop pests." },
    { name: "Soil Health", count: "20+", description: "Soil testing, improvement, and management practices." },
    { name: "Weather Wisdom", count: "15+", description: "Understanding weather patterns for farming decisions." },
  ];

  const articles = [
    { title: "Grape Cultivation Guide: From Planting to Harvest", category: "Crop Guides", readTime: "8 min read" },
    { title: "Managing Powdery Mildew in Grapes", category: "Pest & Disease", readTime: "6 min read" },
    { title: "Soil Testing: When and How to Test Your Farm Soil", category: "Soil Health", readTime: "5 min read" },
    { title: "Monsoon Planning for Kharif Crops", category: "Weather Wisdom", readTime: "7 min read" },
    { title: "Organic Fertiliser Application Guide", category: "Crop Guides", readTime: "9 min read" },
    { title: "Water Management for Sugarcane", category: "Crop Guides", readTime: "10 min read" },
  ];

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
          <h1 className="text-white font-extrabold text-4xl md:text-5xl mb-6 leading-tight animate-fade-in-up animate-delay-200">Knowledge Centre</h1>
          <p className="text-white/90 text-lg max-w-3xl mx-auto animate-fade-in-up animate-delay-300">
            Practical farming knowledge, crop guides, and best practices to help you grow better.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {categories.map((cat) => (
              <div key={cat.name} className="bg-warm-ivory border border-text-muted rounded-xl p-8 animate-fade-in-up">
                <h3 className="text-deep-charcoal font-bold text-lg mb-2">{cat.name}</h3>
                <div className="text-2xl font-extrabold text-deep-forest mb-2">{cat.count}</div>
                <p className="text-text-muted text-sm">{cat.description}</p>
              </div>
            ))}
          </div>
          <h2 className="text-deep-charcoal font-bold text-2xl mb-6">Featured Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div key={article.title} className="bg-warm-ivory border border-text-muted rounded-xl p-6 hover:shadow-md transition-shadow group animate-fade-in-up">
                <span className="text-xs font-bold text-agricultural-green uppercase tracking-wider mb-2 block">{article.category}</span>
                <h3 className="text-deep-charcoal font-bold text-lg mb-2">{article.title}</h3>
                <span className="text-text-muted text-xs">{article.readTime}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
