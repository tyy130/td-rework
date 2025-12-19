import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'News & Updates | Figure AI',
  description: 'Stay updated with the latest news, announcements, and developments from Figure AI.',
};

const newsItems = [
  {
    date: '2024-03-15',
    title: 'Figure AI Announces Series B Funding Round',
    excerpt: 'We are excited to announce our Series B funding round led by top-tier investors to accelerate development and deployment of our humanoid robots.',
    category: 'Funding',
  },
  {
    date: '2024-02-28',
    title: 'Figure 01 Begins Commercial Pilot Program',
    excerpt: 'Our flagship humanoid robot begins commercial deployment in select warehouse facilities, marking a major milestone in robotics automation.',
    category: 'Product',
  },
  {
    date: '2024-01-20',
    title: 'Partnership with Leading Automotive Manufacturer',
    excerpt: 'Figure AI partners with a major automotive company to explore humanoid robot integration in manufacturing operations.',
    category: 'Partnership',
  },
  {
    date: '2023-12-10',
    title: 'New AI Capabilities Demonstrated',
    excerpt: 'Figure 01 demonstrates advanced manipulation and natural language understanding capabilities in live demonstration.',
    category: 'Technology',
  },
  {
    date: '2023-11-05',
    title: 'Opening New Development Facility',
    excerpt: 'Figure AI opens state-of-the-art development and testing facility to accelerate robot development.',
    category: 'Company',
  },
];

export default function NewsPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            News & Updates
          </h1>
          <p className="text-2xl text-gray-300">
            Latest announcements from Figure AI
          </p>
        </div>
      </section>

      {/* News List */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {newsItems.map((item, index) => (
              <article key={index} className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-white/30 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm text-gray-400">
                    {new Date(item.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                  <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-semibold">
                    {item.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
                <p className="text-gray-300 leading-relaxed">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
