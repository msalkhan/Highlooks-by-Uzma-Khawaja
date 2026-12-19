import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ATELIER_INFO } from '../data/atelierData';

interface TopNavProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Consultation', href: '#consultation' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
];

export function TopNav({ onOpenBooking }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0F0F11]/95 backdrop-blur-md border-b border-[#D4AF7A]/20'
          : 'bg-[#0F0F11]/70 backdrop-blur-sm border-b border-[#D4AF7A]/10'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-medium tracking-[0.22em] text-[#F6F3EE] hover:text-[#D4AF7A] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          {ATELIER_INFO.wordmark}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.06em] text-[#B8B1A6]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F6F3EE] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-[#D4AF7A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.12em] bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E2C294] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F6F3EE] hover:text-[#D4AF7A] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D4AF7A]/20 bg-[#0F0F11] px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl text-[#F6F3EE] hover:text-[#D4AF7A] py-1.5 border-b border-[#D4AF7A]/12 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="mt-2 w-full py-3.5 px-5 text-xs font-medium tracking-[0.14em] bg-[#D4AF7A] text-[#0F0F11] hover:bg-[#E2C294] transition-colors whitespace-nowrap"
            >
              Book a Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
