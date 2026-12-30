import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'CALL FOR PAPERS', href: '#call-for-papers' },
    { name: 'SUBMISSIONS', href: '#submission-publication' },
    { name: 'REGISTRATION', href: '#registration-fee' },
    { name: 'DATES', href: '#registration-dates' },
    { name: 'COLLABORATORS', href: '#collaborations' },
    { name: 'COMMITTEE', href: '#Committee' },
    { name: 'CONTACT US', href: '#contact-us' },
    { name: 'CMT ACKNOWLEDGMENT', href: '#cmt-acknowledgment' },
  ];

  return (
    <header
      id="topnav"
      className={`fixed top-0 left-0 right-0 z-40 bg-white transition-all duration-200 ${
        scrolled ? 'shadow-sm py-1' : 'py-2'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[70px] gap-4">
          {/* Official Aditya University Logo on the left */}
          <a href="#home" className="flex items-center shrink-0">
            <img
              src="/images/au-logo.webp"
              alt="Aditya University"
              className="h-10 sm:h-12 xl:h-14 w-auto object-contain"
            />
          </a>

          {/* Clean Desktop Navigation on the right */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#3c4858] hover:text-[#f15a24] text-[10.5px] xl:text-[12px] 2xl:text-[12.5px] font-bold tracking-wide xl:tracking-wider uppercase whitespace-nowrap transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-[#f15a24] p-2 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-2.5 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-[#3c4858] hover:text-[#f15a24] text-xs font-bold tracking-wider py-1.5 border-b border-slate-50 uppercase"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
