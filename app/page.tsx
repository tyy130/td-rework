import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            The Future of Work
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Building general purpose humanoid robots to transform the workforce and address labor shortages
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/figure" 
              className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
            >
              Discover Figure
            </Link>
            <Link 
              href="/careers" 
              className="px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Join Us
            </Link>
          </div>
        </div>
      </section>

      {/* Product Teasers */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Our Products</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Figure Teaser */}
            <Link href="/figure" className="group">
              <div className="relative h-96 bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold mb-3">Figure 01</h3>
                  <p className="text-gray-300 mb-4">
                    Our flagship humanoid robot designed for commercial deployment
                  </p>
                  <span className="text-white font-semibold inline-flex items-center group-hover:translate-x-2 transition-transform">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>

            {/* Helix Teaser */}
            <Link href="/helix" className="group">
              <div className="relative h-96 bg-gradient-to-br from-blue-950 to-black rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold mb-3">Helix</h3>
                  <p className="text-gray-300 mb-4">
                    Advanced AI vision and manipulation system powering our robots
                  </p>
                  <span className="text-white font-semibold inline-flex items-center group-hover:translate-x-2 transition-transform">
                    Learn More →
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-12">
            We are building the world's most advanced humanoid robots to eliminate the need for 
            unsafe and undesirable work, and to positively impact humanity's future.
          </p>
          <Link 
            href="/master-plan" 
            className="inline-block px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
          >
            Read Our Master Plan
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-300 mb-8">
            Subscribe to receive the latest news and updates from Figure AI
          </p>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
