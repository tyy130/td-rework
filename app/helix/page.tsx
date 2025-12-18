import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Helix AI - Vision & Manipulation System | Figure AI',
  description: 'Helix is our advanced AI vision and manipulation system that powers the intelligent capabilities of our humanoid robots.',
};

export default function HelixPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950 to-black"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Helix
          </h1>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
            Advanced AI vision and manipulation system
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">The Intelligence Behind Our Robots</h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-12">
            Helix is the proprietary AI system that enables our humanoid robots to perceive, 
            understand, and interact with the world. Built on cutting-edge computer vision 
            and machine learning technologies, Helix provides real-time decision-making 
            capabilities that allow our robots to work safely alongside humans.
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Core Capabilities</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Visual Perception</h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced computer vision enables real-time object detection, recognition, 
                and spatial understanding in complex environments.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Motion Planning</h3>
              <p className="text-gray-300 leading-relaxed">
                Sophisticated algorithms generate optimal trajectories for manipulation 
                and navigation tasks while ensuring safety and efficiency.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Learning & Adaptation</h3>
              <p className="text-gray-300 leading-relaxed">
                Continuous learning capabilities allow robots to improve performance 
                over time and adapt to new tasks and environments.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Natural Interaction</h3>
              <p className="text-gray-300 leading-relaxed">
                Integration with language models enables natural communication and 
                understanding of complex instructions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Technology Stack</h2>
          
          <div className="space-y-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Neural Networks</h3>
              <p className="text-gray-300 leading-relaxed">
                Custom-designed neural network architectures optimized for real-time inference 
                on embedded systems, enabling fast and efficient decision-making.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Sensor Fusion</h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced algorithms combine data from multiple sensors including cameras, 
                LiDAR, and IMUs to create a comprehensive understanding of the environment.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Edge Computing</h3>
              <p className="text-gray-300 leading-relaxed">
                Powerful onboard computing enables real-time processing and decision-making 
                without relying on cloud connectivity.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
