import Link from 'next/link';
import NewsletterForm from '@/components/NewsletterForm';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Ultra Minimal */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-extralight mb-8 tracking-tighter leading-none">
            Building the<br />
            <span className="font-normal">Future of Work</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
            Advancing humanoid robotics to transform industries and expand human capability
          </p>
          <div className="flex gap-6 justify-center">
            <Link 
              href="/figure" 
              className="px-10 py-4 bg-white text-black text-sm font-medium hover:bg-gray-100 transition-all duration-300"
            >
              Explore Technology
            </Link>
            <Link 
              href="/careers" 
              className="px-10 py-4 border border-white/30 text-white text-sm font-medium hover:bg-white/5 transition-all duration-300"
            >
              Join Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* Product Section - Grid Layout */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-extralight mb-4 tracking-tight">Technology</h2>
          <p className="text-gray-500 text-lg mb-20 font-light">Pioneering humanoid robotics systems</p>
          
          <div className="grid md:grid-cols-2 gap-px bg-white/5">
            {/* Figure Card */}
            <Link href="/figure" className="group bg-black p-12 hover:bg-white/5 transition-all duration-500">
              <div className="mb-6">
                <div className="w-12 h-12 bg-white/10 mb-6"></div>
                <h3 className="text-3xl font-light mb-4 tracking-tight">Figure 01</h3>
                <p className="text-gray-400 leading-relaxed font-light mb-6">
                  General purpose humanoid robot designed for commercial deployment in dynamic environments
                </p>
              </div>
              <div className="flex items-center text-sm text-white group-hover:translate-x-2 transition-transform duration-300">
                <span className="font-medium">Learn more</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* Helix Card */}
            <Link href="/helix" className="group bg-black p-12 hover:bg-white/5 transition-all duration-500">
              <div className="mb-6">
                <div className="w-12 h-12 bg-blue-500/20 mb-6"></div>
                <h3 className="text-3xl font-light mb-4 tracking-tight">Helix</h3>
                <p className="text-gray-400 leading-relaxed font-light mb-6">
                  Advanced AI vision and manipulation platform powering intelligent robotic systems
                </p>
              </div>
              <div className="flex items-center text-sm text-white group-hover:translate-x-2 transition-transform duration-300">
                <span className="font-medium">Learn more</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Statement - Clean Typography */}
      <section className="py-32 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-extralight mb-12 tracking-tight leading-tight">
            Expanding human capability through intelligent robotics
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed mb-12 font-light max-w-3xl">
            We're developing autonomous humanoid robots to address critical labor challenges and enable 
            people to focus on more meaningful work. Our mission is to create a future where advanced 
            robotics technology positively impacts humanity.
          </p>
          <Link 
            href="/master-plan" 
            className="inline-flex items-center text-sm font-medium hover:text-gray-300 transition-colors"
          >
            <span>View our roadmap</span>
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            <div>
              <div className="text-5xl font-light mb-4">5+</div>
              <div className="text-gray-500 font-light">Hours runtime</div>
            </div>
            <div>
              <div className="text-5xl font-light mb-4">20kg</div>
              <div className="text-gray-500 font-light">Payload capacity</div>
            </div>
            <div>
              <div className="text-5xl font-light mb-4">167cm</div>
              <div className="text-gray-500 font-light">Human-scale height</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter - Minimal */}
      <section className="py-32 px-6 border-t border-white/5">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-light mb-4 tracking-tight">Stay informed</h2>
          <p className="text-gray-500 mb-10 font-light">
            Subscribe for updates on our technology and developments
          </p>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
