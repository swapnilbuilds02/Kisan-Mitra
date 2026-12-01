import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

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

      <section className="py-24 bg-[#174C38]">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-[#FFFFFF] font-extrabold text-4xl md:text-5xl mb-6 leading-tight">Knowledge Centre</h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-3xl mx-auto">
            Practical farming knowledge, crop guides, and best practices to help you grow better.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#FFFFFF]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {categories.map((cat) => (
              <div key={cat.name} className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-8">
                <h3 className="text-[#202923] font-bold text-lg mb-2">{cat.name}</h3>
                <div className="text-2xl font-extrabold text-[#174C38] mb-2">{cat.count}</div>
                <p className="text-[#526e5a] text-sm">{cat.description}</p>
              </div>
            ))}
          </div>
          <h2 className="text-[#202923] font-bold text-2xl mb-6">Featured Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div key={article.title} className="bg-[#F7F7F2] border border-[#d5e2d5] rounded-xl p-6">
                <span className="text-[10px] font-bold text-[#34785A] uppercase tracking-wider mb-2 block">{article.category}</span>
                <h3 className="text-[#202923] font-bold text-lg mb-2">{article.title}</h3>
                <span className="text-[#526e5a] text-xs">{article.readTime}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
