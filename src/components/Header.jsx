import { useState, useEffect } from 'react';
import { NAV_LINKS, SITE } from '../constants/site';
import { scrollToSection } from '../utils/helpers';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-it-blue backdrop-blur-xl border-b border-white/10 shadow-lg shadow-it-blue/20`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('#hero')}
          className="flex items-center gap-2 group"
        >
          <span className="text-xl">🪐</span>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-white">IT</span>
            <span className="text-it-green"> Universe</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="px-4 py-2 text-sm text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-all duration-200 font-medium tracking-wide"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#clubs')}
            className="ml-3 px-5 py-2 text-sm font-bold rounded-full bg-it-green text-it-blue hover:brightness-110 transition-all duration-200 shadow-lg shadow-it-green/20"
          >
            Rejoindre un club
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-it-blue/95 backdrop-blur-xl border-t border-white/10 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="text-left px-4 py-3 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition-all text-sm font-medium"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}