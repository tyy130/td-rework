import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Company - About Figure AI',
  description: 'Learn about Figure AI, our mission, vision, and the team building the future of humanoid robotics.',
};

export default function CompanyPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            About Figure AI
          </h1>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto">
            Building the future of work with humanoid robotics
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Figure AI is on a mission to expand human capability and create a world with abundant labor. 
            We're building the world's most advanced general purpose humanoid robots to eliminate the 
            need for unsafe and undesirable work while addressing global labor shortages.
          </p>
          <p className="text-xl text-gray-300 leading-relaxed">
            Our technology will transform industries, improve quality of life, and help humanity 
            reach its full potential by allowing people to focus on creative and meaningful work.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Values</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Innovation</h3>
              <p className="text-gray-300 leading-relaxed">
                We push the boundaries of what's possible in robotics, AI, and automation.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Excellence</h3>
              <p className="text-gray-300 leading-relaxed">
                We hold ourselves to the highest standards in engineering and execution.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Impact</h3>
              <p className="text-gray-300 leading-relaxed">
                We're committed to creating technology that positively impacts humanity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">World-Class Team</h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-12">
            Our team includes leading experts in robotics, AI, mechanical engineering, and software 
            development from top institutions and companies worldwide. Together, we're tackling 
            some of the most challenging problems in robotics.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Get in Touch</h2>
          <p className="text-gray-300 mb-12 text-center">
            Have questions or interested in partnering with us? We'd love to hear from you.
          </p>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
