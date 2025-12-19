import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Culture - Life at Figure AI',
  description: 'Learn about the culture, values, and working environment at Figure AI.',
};

export default function CulturePage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Our Culture
          </h1>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
            Building the future together
          </p>
        </div>
      </section>

      {/* Culture Overview */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Life at Figure AI</h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-12">
            At Figure AI, we've built a culture that attracts and retains the world's best talent. 
            We believe in empowering our team members to do their best work, take ownership, and 
            push the boundaries of what's possible in robotics and AI.
          </p>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Core Principles</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Move Fast</h3>
              <p className="text-gray-300 leading-relaxed">
                We value speed and iteration. We ship quickly, learn from our mistakes, 
                and continuously improve our products and processes.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Think Big</h3>
              <p className="text-gray-300 leading-relaxed">
                We tackle ambitious problems that others think are impossible. We're building 
                technology that will fundamentally change how humans work.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Own It</h3>
              <p className="text-gray-300 leading-relaxed">
                Every team member takes full ownership of their work and its impact on the 
                company's mission. We trust our people to make the right decisions.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Collaborate</h3>
              <p className="text-gray-300 leading-relaxed">
                We work together across disciplines to solve complex problems. The best ideas 
                come from diverse perspectives and open collaboration.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Be Curious</h3>
              <p className="text-gray-300 leading-relaxed">
                We encourage continuous learning and experimentation. We're always exploring 
                new technologies and approaches to improve our robots.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Stay Humble</h3>
              <p className="text-gray-300 leading-relaxed">
                We're tackling hard problems and we don't have all the answers. We stay humble, 
                listen to feedback, and learn from everyone around us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Benefits & Perks</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Health & Wellness</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Comprehensive health insurance</li>
                <li>• Dental and vision coverage</li>
                <li>• Mental health support</li>
                <li>• Gym membership</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Financial</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Competitive salary</li>
                <li>• Equity compensation</li>
                <li>• 401(k) matching</li>
                <li>• Relocation assistance</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Work-Life Balance</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Flexible work arrangements</li>
                <li>• Unlimited PTO</li>
                <li>• Parental leave</li>
                <li>• Learning & development budget</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
