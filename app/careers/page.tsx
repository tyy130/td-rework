import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Careers - Join Figure AI',
  description: 'Join our team and help build the future of humanoid robotics. Explore career opportunities at Figure AI.',
};

const openPositions = [
  {
    title: 'Senior Robotics Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'Machine Learning Engineer',
    department: 'AI/ML',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'Computer Vision Engineer',
    department: 'AI/ML',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'Mechanical Engineer',
    department: 'Hardware',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'Controls Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'Full Stack Engineer',
    department: 'Software',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Join Our Team
          </h1>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
            Help us build the future of humanoid robotics
          </p>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Figure AI?</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Cutting-Edge Technology</h3>
              <p className="text-gray-300 leading-relaxed">
                Work on the most advanced humanoid robots in the world, pushing the boundaries 
                of robotics, AI, and automation.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Talented Team</h3>
              <p className="text-gray-300 leading-relaxed">
                Collaborate with world-class engineers, researchers, and innovators from top 
                institutions and companies.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Real Impact</h3>
              <p className="text-gray-300 leading-relaxed">
                Your work will directly contribute to technology that will transform industries 
                and improve lives globally.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Growth & Learning</h3>
              <p className="text-gray-300 leading-relaxed">
                Rapid growth opportunities in a fast-paced environment with continuous learning 
                and development.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link 
              href="/culture" 
              className="inline-block px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Learn About Our Culture
            </Link>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Open Positions</h2>
          
          <div className="space-y-4">
            {openPositions.map((position, index) => (
              <div 
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-white/30 transition-all cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{position.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                      <span>{position.department}</span>
                      <span>•</span>
                      <span>{position.location}</span>
                      <span>•</span>
                      <span>{position.type}</span>
                    </div>
                  </div>
                  <button className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
