'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold tracking-tight hover:text-gray-300 transition-colors">
            FIGURE
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/figure" className="text-sm hover:text-gray-300 transition-colors">
              Figure
            </Link>
            <Link href="/helix" className="text-sm hover:text-gray-300 transition-colors">
              Helix
            </Link>
            <Link href="/company" className="text-sm hover:text-gray-300 transition-colors">
              Company
            </Link>
            <Link href="/news" className="text-sm hover:text-gray-300 transition-colors">
              News
            </Link>
            <Link href="/careers" className="text-sm hover:text-gray-300 transition-colors">
              Careers
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
