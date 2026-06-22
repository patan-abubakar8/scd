import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import type { INavLink } from '../../domain/types';

const navLinks: INavLink[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface IHeaderProps {
  currentPath?: string;
  onBookAppointment: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header = ({ currentPath = '#home', onBookAppointment, theme, onToggleTheme }: IHeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleBook = () => {
    setIsMenuOpen(false);
    onBookAppointment();
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="relative flex items-center justify-between py-5 md:py-8 px-5 sm:px-6 md:px-12 max-w-[1440px] mx-auto">

        {/* Mobile Menu Button - Left */}
        <button
          className="lg:hidden text-text-primary p-1.5 z-20 flex items-center justify-center"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="material-symbols-outlined text-[24px] sm:text-[30px]">menu</span>
        </button>

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:transform-none z-10 flex items-center">
          <img
            src={theme === 'dark' ? '/scd-logo-white.png' : '/scd-logo.png'}
            alt="Super Ceiling Decorations"
            className="h-5 sm:h-6 md:h-7 w-auto object-contain transition-opacity duration-300"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:block">
          <ul className="flex gap-8 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`font-medium text-base transition-colors duration-200 ${currentPath === link.href || (currentPath === '' && link.href === '#home')
                      ? 'text-gold'
                      : 'text-text-primary hover:text-gold'
                    }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side: Book button (desktop) + icon links */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 md:gap-3 z-20">
          <button
            onClick={handleBook}
            className="hidden lg:inline-flex items-center gap-2 bg-text-primary text-bg py-2.5 px-5 rounded-[6px] text-sm font-semibold transition-all duration-200 hover:bg-gold hover:text-white"
          >
            Book Appointment
          </button>

          {/* Theme Switcher (desktop only) */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="hidden lg:flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-text-primary/20 text-text-primary bg-card-bg transition-all duration-200 hover:border-gold hover:text-gold hover:bg-gold/5 cursor-pointer"
          >
            {theme === 'dark' ? (
              <span className="material-symbols-outlined text-[18px] md:text-[21px]">light_mode</span>
            ) : (
              <span className="material-symbols-outlined text-[18px] md:text-[21px]">dark_mode</span>
            )}
          </button>

          <a
            href="tel:+919248897902"
            className="flex items-center justify-center w-[34px] h-[34px] sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border border-text-primary/20 text-text-primary bg-card-bg transition-all duration-200 hover:border-gold hover:text-gold hover:bg-gold/5"
          >
            <span className="material-symbols-outlined text-[14px] sm:text-[17px] md:text-[20px]">call</span>
          </a>
          <a
            href="https://wa.me/919248897902"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-[34px] h-[34px] sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border border-text-primary/20 text-text-primary bg-card-bg transition-all duration-200 hover:border-gold hover:text-gold hover:bg-gold/5"
          >
            <FaWhatsapp className="w-[19px] h-[19px] sm:w-[22px] sm:h-[22px] md:w-[25px] md:h-[25px]" />
          </a>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-card-bg z-50 transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col shadow-2xl ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center">
            <img
              src={theme === 'dark' ? '/scd-logo-white.png' : '/scd-logo.png'}
              alt="Super Ceiling Decorations"
              className="h-6 w-auto object-contain"
            />
          </div>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-text-primary hover:text-gold transition-colors flex items-center justify-center"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-6">
          <ul className="flex flex-col gap-6 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block text-lg font-medium transition-colors duration-200 ${currentPath === link.href || (currentPath === '' && link.href === '#home')
                      ? 'text-gold'
                      : 'text-text-primary hover:text-gold'
                    }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 border-t border-border flex flex-col gap-4">
          {/* Theme Switcher in hamburg menu drawer */}
          <div className="flex items-center justify-between pb-2">
            <span className="text-sm font-semibold text-text-primary">Theme Mode</span>
            <button
              onClick={onToggleTheme}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-text-primary/20 text-text-primary bg-card-bg text-xs font-semibold hover:border-gold hover:text-gold cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <span className="material-symbols-outlined text-[16px]">light_mode</span>
                  <span>Light</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px]">dark_mode</span>
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>

          <button
            onClick={handleBook}
            className="w-full bg-text-primary text-bg py-3 rounded-[6px] text-base font-semibold transition-all hover:bg-gold hover:text-white shadow-none"
          >
            Book Free Appointment
          </button>
        </div>
      </div>
    </>
  );
};
