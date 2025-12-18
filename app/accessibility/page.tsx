import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accessibility Statement | Figure AI',
  description: 'Figure AI is committed to ensuring digital accessibility for people with disabilities.',
};

export default function AccessibilityPage() {
  return (
    <main className="min-h-screen pt-16">
      <section className="py-24 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-8">Accessibility Statement</h1>
          <p className="text-gray-400 mb-12">Last Updated: December 18, 2024</p>

          <div className="space-y-8 text-gray-300">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Our Commitment</h2>
              <p className="leading-relaxed">
                Figure AI is committed to ensuring digital accessibility for people with disabilities. 
                We are continually improving the user experience for everyone and applying the relevant 
                accessibility standards to ensure we provide equal access to all of our users.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Conformance Status</h2>
              <p className="leading-relaxed">
                We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. 
                These guidelines explain how to make web content more accessible for people with 
                disabilities and more user-friendly for everyone.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Accessibility Features</h2>
              <p className="leading-relaxed mb-4">
                Our website includes the following accessibility features:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Semantic HTML markup for screen reader compatibility</li>
                <li>Keyboard navigation support for all interactive elements</li>
                <li>Sufficient color contrast ratios for text and backgrounds</li>
                <li>Alternative text for images and media content</li>
                <li>Clear and consistent navigation structure</li>
                <li>Responsive design that works on various devices and screen sizes</li>
                <li>Forms with clear labels and error messages</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Known Limitations</h2>
              <p className="leading-relaxed">
                Despite our best efforts to ensure accessibility of this website, there may be some 
                limitations. We are actively working to address any issues and improve the accessibility 
                of our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Assistive Technologies</h2>
              <p className="leading-relaxed mb-4">
                Our website is designed to be compatible with the following assistive technologies:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Screen readers (JAWS, NVDA, VoiceOver, TalkBack)</li>
                <li>Screen magnification software</li>
                <li>Speech recognition software</li>
                <li>Alternative input devices</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Third-Party Content</h2>
              <p className="leading-relaxed">
                Some content on our website may be provided by third parties. While we strive to ensure 
                all content meets accessibility standards, we cannot always control third-party content 
                accessibility.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Feedback</h2>
              <p className="leading-relaxed">
                We welcome your feedback on the accessibility of this website. Please let us know if 
                you encounter accessibility barriers by contacting us through our contact form. We will 
                make every effort to respond to your feedback and address any issues promptly.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Ongoing Improvements</h2>
              <p className="leading-relaxed">
                We regularly review our website and make improvements to ensure it remains accessible. 
                This includes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                <li>Regular accessibility audits and testing</li>
                <li>Training our team on accessibility best practices</li>
                <li>Incorporating accessibility into our development process</li>
                <li>Staying current with accessibility standards and guidelines</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
              <p className="leading-relaxed">
                If you need assistance accessing content on this website or have suggestions for 
                improving accessibility, please contact us. We take your feedback seriously and will 
                consider it as we evaluate ways to accommodate all of our users and our overall 
                accessibility policies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
