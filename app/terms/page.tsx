import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Figure AI',
  description: 'Terms of Service for Figure AI website and services.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen pt-16">
      <section className="py-24 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-8">Terms of Service</h1>
          <p className="text-gray-400 mb-12">Last Updated: December 18, 2024</p>

          <div className="space-y-8 text-gray-300">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
              <p className="leading-relaxed">
                By accessing and using this website, you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please 
                do not use this service.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
              <p className="leading-relaxed mb-4">
                Permission is granted to temporarily download one copy of the materials on Figure AI's 
                website for personal, non-commercial transitory viewing only. This is the grant of a 
                license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>modify or copy the materials;</li>
                <li>use the materials for any commercial purpose or for any public display;</li>
                <li>attempt to reverse engineer any software contained on Figure AI's website;</li>
                <li>remove any copyright or other proprietary notations from the materials; or</li>
                <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">3. Disclaimer</h2>
              <p className="leading-relaxed">
                The materials on Figure AI's website are provided on an 'as is' basis. Figure AI makes 
                no warranties, expressed or implied, and hereby disclaims and negates all other warranties 
                including, without limitation, implied warranties or conditions of merchantability, fitness 
                for a particular purpose, or non-infringement of intellectual property or other violation 
                of rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">4. Limitations</h2>
              <p className="leading-relaxed">
                In no event shall Figure AI or its suppliers be liable for any damages (including, without 
                limitation, damages for loss of data or profit, or due to business interruption) arising 
                out of the use or inability to use the materials on Figure AI's website, even if Figure AI 
                or a Figure AI authorized representative has been notified orally or in writing of the 
                possibility of such damage.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">5. Intellectual Property</h2>
              <p className="leading-relaxed">
                All content included on this site, such as text, graphics, logos, images, and software, 
                is the property of Figure AI or its content suppliers and protected by international 
                copyright laws. The compilation of all content on this site is the exclusive property 
                of Figure AI and protected by international copyright laws.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">6. Governing Law</h2>
              <p className="leading-relaxed">
                These terms and conditions are governed by and construed in accordance with the laws of 
                the State of California and you irrevocably submit to the exclusive jurisdiction of the 
                courts in that location.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">7. Changes to Terms</h2>
              <p className="leading-relaxed">
                Figure AI reserves the right to revise these terms of service at any time without notice. 
                By using this website, you are agreeing to be bound by the then current version of these 
                terms of service.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">8. Contact Information</h2>
              <p className="leading-relaxed">
                If you have any questions about these Terms of Service, please contact us through our 
                contact form or by email.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
