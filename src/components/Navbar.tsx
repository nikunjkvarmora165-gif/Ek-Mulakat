import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  savedCount: number;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'Our Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#dates', label: 'Date Experiences' },
] as const;

export function Navbar({ onOpenBooking, savedCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleBookClick = () => {
    setMenuOpen(false);
    onOpenBooking();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#faf8f4]/95 backdrop-blur-sm transition-colors duration-200 ${
        scrolled ? 'border-b border-[#e5ddd1]' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:h-20 md:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="inline-flex flex-col items-center leading-none shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span className="font-serif text-[26px] md:text-[30px] font-bold text-[#A66E58] leading-none">
            Ek Mulakat<span className="text-[#29251f]">.</span>
          </span>
          <small className="mt-[3px] text-[9px] font-medium tracking-[4px] text-[#29251f] uppercase text-center leading-none pl-[4px]">
            THE DATE CAFÉ
          </small>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#433d35] transition-colors duration-150 hover:text-[#a66e58] whitespace-nowrap shrink-0 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#a66e58] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="hidden md:inline-flex items-center justify-center border border-[#a66e58] bg-[#a66e58] px-5 py-2.5 text-sm font-medium text-[#faf8f4] transition-colors duration-150 hover:bg-[#80513f] hover:border-[#80513f] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {savedCount > 0 ? `Book a Table (${savedCount})` : 'Book a Table'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center text-[#29251f] transition-colors hover:text-[#a66e58] md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#e5ddd1] bg-[#faf8f4] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center text-base font-medium text-[#29251f] transition-colors hover:text-[#a66e58] border-b border-[#f0ebe3]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleBookClick}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center bg-[#a66e58] px-5 py-3 text-sm font-medium text-[#faf8f4] transition-colors hover:bg-[#80513f] cursor-pointer"
            >
              {savedCount > 0 ? `Book a Table (${savedCount} saved)` : 'Book a Table'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
