import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Search, BookOpen, Feather } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      
      setIsScrolled(currentScroll > 40);
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Newsletter', href: '#newsletter' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Services', href: '#services' },
    { name: 'Research', href: '#research' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Reading Progress Line */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-[#9AA89A] z-50 transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#EAE5DC] py-4 shadow-xs'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand & Logo */}
          <a
            href="#"
            className="group flex flex-col tracking-tight transition-opacity hover:opacity-85"
          >
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#222222]">
              Jahnabi Saikia
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#777777] flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9AA89A] inline-block animate-pulse"></span>
              Science Communication & Medical Writing
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name.toLowerCase();
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.18em] font-medium transition-all relative py-1 ${
                    isActive
                      ? 'text-[#222222] font-semibold'
                      : 'text-[#777777] hover:text-[#222222]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#9AA89A] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-full text-[#777777] hover:text-[#222222] hover:bg-[#FAF8F4] transition-colors border border-transparent hover:border-[#EAE5DC]"
              title="Search Portfolio & Articles (Cmd+K)"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-[0.15em] bg-[#222222] text-[#FAF8F4] hover:bg-[#C7A56A] transition-all duration-300 flex items-center gap-1.5 shadow-xs"
            >
              <span>Initiate Brief</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#222222]"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#222222] focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#FAF8F4] flex flex-col justify-between p-8 pt-28 md:hidden animate-fade-in">
          <div className="flex flex-col gap-6">
            <p className="text-[10px] uppercase tracking-[0.25em] font-medium text-[#777777] border-b border-[#EAE5DC] pb-2">
              Navigation Index
            </p>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-3xl font-light text-[#222222] hover:text-[#9AA89A] transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-5 h-5 text-[#777777]" />
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-[#EAE5DC] flex flex-col gap-4">
            <p className="text-xs text-[#777777] font-light">
              Science Communication & Medical Writing for Global Health Leaders.
            </p>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 rounded-full bg-[#222222] text-[#FAF8F4] text-xs font-medium uppercase tracking-[0.18em]"
            >
              Initiate Editorial Brief
            </a>
          </div>
        </div>
      )}
    </>
  );
};
