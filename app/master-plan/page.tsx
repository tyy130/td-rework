import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Master Plan - The Future of Humanoid Robotics | Figure AI',
  description: 'Our vision for the future of humanoid robotics and how we plan to transform the global workforce.',
};

export default function MasterPlanPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Master Plan
          </h1>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
            Our roadmap to abundant labor and human capability expansion
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">The Vision</h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            The world faces a critical labor shortage. As populations age and birth rates decline, 
            there simply aren't enough people to do all the work that needs to be done. At the same 
            time, millions of jobs remain dangerous, repetitive, or undesirable.
          </p>
          <p className="text-xl text-gray-300 leading-relaxed">
            We believe general purpose humanoid robots are the solution. By developing robots that 
            can perform any task a human can do, we can address labor shortages while freeing humans 
            to focus on creative, meaningful, and fulfilling work.
          </p>
        </div>
      </section>

      {/* Phases */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">The Roadmap</h2>
          
          <div className="space-y-12">
            {/* Phase 1 */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-2 bg-white text-black font-bold rounded-full">Phase 1</span>
                <span className="text-gray-400">2024-2025</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Initial Deployment</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Deploy first-generation humanoid robots in controlled environments such as warehouses, 
                manufacturing facilities, and logistics centers. Focus on proving commercial viability 
                and gathering real-world operational data.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>• Complete pilot programs with strategic partners</li>
                <li>• Validate core manipulation and navigation capabilities</li>
                <li>• Achieve 90%+ uptime in production environments</li>
                <li>• Gather data to improve AI systems</li>
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-2 bg-white/10 border border-white font-bold rounded-full">Phase 2</span>
                <span className="text-gray-400">2025-2027</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Scale Production</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Scale manufacturing to produce thousands of robots per year. Expand deployment to 
                additional industries including automotive, aerospace, and retail.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>• Build automated production facilities</li>
                <li>• Expand to new use cases and industries</li>
                <li>• Improve robot capabilities through ML</li>
                <li>• Reduce cost per unit by 50%+</li>
              </ul>
            </div>

            {/* Phase 3 */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-2 bg-white/10 border border-white font-bold rounded-full">Phase 3</span>
                <span className="text-gray-400">2027-2030</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Mass Market Deployment</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Achieve mass market deployment with robots performing millions of tasks globally. 
                Expand into consumer applications and personal assistance.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>• Produce 100,000+ robots annually</li>
                <li>• Deploy in healthcare, construction, and agriculture</li>
                <li>• Develop consumer-focused robot variants</li>
                <li>• Establish global service and support network</li>
              </ul>
            </div>

            {/* Phase 4 */}
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-2 bg-white/10 border border-white font-bold rounded-full">Phase 4</span>
                <span className="text-gray-400">2030+</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Abundant Labor</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Achieve the vision of abundant labor where humanoid robots perform most undesirable 
                work, fundamentally transforming the global economy and human potential.
              </p>
              <ul className="space-y-2 text-gray-300">
                <li>• Millions of robots deployed globally</li>
                <li>• Address critical labor shortages worldwide</li>
                <li>• Enable humans to focus on creative work</li>
                <li>• Continuous AI improvement and new capabilities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">The Impact</h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            When successful, this plan will fundamentally change human society for the better. 
            We'll eliminate dangerous and undesirable work, address critical labor shortages, 
            and free humanity to pursue more meaningful and creative endeavors.
          </p>
          <p className="text-xl text-gray-300 leading-relaxed">
            This is the future we're building—a future where technology serves humanity and 
            expands what's possible for everyone.
          </p>
        </div>
      </section>
    </main>
  );
}
