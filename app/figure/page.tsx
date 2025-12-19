import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Figure 01 - Humanoid Robot | Figure AI',
  description: 'Figure 01 is our flagship general purpose humanoid robot designed for commercial deployment in warehouses, manufacturing, and logistics.',
};

export default function FigurePage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Figure 01
          </h1>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
            The world's most advanced general purpose humanoid robot
          </p>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Technical Specifications</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Physical</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Height: 5'6" (167 cm)</li>
                <li>Weight: 130 lbs (60 kg)</li>
                <li>Payload: 44 lbs (20 kg)</li>
                <li>Runtime: 5 hours</li>
              </ul>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Capabilities</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Bipedal locomotion</li>
                <li>Object manipulation</li>
                <li>Visual perception</li>
                <li>Natural language understanding</li>
              </ul>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Applications</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Warehouse operations</li>
                <li>Manufacturing assembly</li>
                <li>Logistics and delivery</li>
                <li>Hazardous environments</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Key Features</h2>
          
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Advanced AI Vision System</h3>
              <p className="text-gray-300 leading-relaxed">
                Powered by our proprietary Helix system, Figure 01 can perceive and understand its environment 
                with human-level accuracy, enabling it to navigate complex spaces and manipulate objects safely.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Whole-Body Control</h3>
              <p className="text-gray-300 leading-relaxed">
                Our advanced control system enables smooth, natural movement through complex environments while 
                maintaining stability and safety in dynamic situations.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Dexterous Manipulation</h3>
              <p className="text-gray-300 leading-relaxed">
                Five-fingered hands with human-like dexterity allow Figure 01 to perform delicate tasks and 
                interact with tools and objects designed for human use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Interested in Deploying Figure 01?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact our team to learn more about commercial deployment options
          </p>
          <Link 
            href="/company" 
            className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
