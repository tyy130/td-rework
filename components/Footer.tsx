import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <h3 className="font-light text-sm mb-6 text-gray-500">Products</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/figure" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Figure
                </Link>
              </li>
              <li>
                <Link href="/helix" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Helix
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-light text-sm mb-6 text-gray-500">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/company" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/culture" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Culture
                </Link>
              </li>
              <li>
                <Link href="/master-plan" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Master Plan
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-light text-sm mb-6 text-gray-500">Legal</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/terms" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-light text-sm mb-6 text-gray-500">Connect</h3>
            <ul className="space-y-4">
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm font-light text-white hover:text-gray-400 transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5">
          <p className="text-xs font-light text-gray-500">
            © {new Date().getFullYear()} Figure AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
