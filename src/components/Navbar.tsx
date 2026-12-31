import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollProgress } from '../hooks/useCafeMotion';

interface NavbarProps {
  onOpenBooking: () => void;
  savedCount: number;
}

const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'Our Story' },
  { href: '#menu', id: 'menu', label: 'Menu' },
  { href: '#dates', id: 'dates', label: 'Date Experiences' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
] as const;

export function Navbar({ onOpenBooking, savedCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleBookClick = () => {
    setMenuOpen(false);
    onOpenBooking();
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 md:px-6 md:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto relative mx-auto max-w-6xl overflow-hidden rounded-[28px] md:rounded-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#fbf8f3]/92 backdrop-blur-xl border border-[#dfd1bf] shadow-[0_18px_42px_-22px_rgba(27,22,18,0.34)]'
            : 'bg-[#fbf8f3]/80 backdrop-blur-md border border-[#e7dbcc]/80 shadow-[0_12px_30px_-24px_rgba(27,22,18,0.22)]'
        }`}
      >
        {/* Subtle scroll reading progress hairline tucked inside rounded top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-[2px] bg-transparent overflow-hidden rounded-full"
        >
          <div
            className="h-full bg-gradient-to-r from-[#9a5a42] via-[#d6a481] to-[#74402d] transition-transform duration-100 ease-out origin-left"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <div className="flex h-16 items-center justify-between gap-6 px-5 md:h-[72px] md:px-7">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={handleLinkClick}
            className="inline-flex flex-col items-center leading-none shrink-0 whitespace-nowrap transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span className="font-serif text-[25px] md:text-[28px] font-bold text-[#9a5a42] leading-none">
              Mulakate
            </span>
            <small className="mt-[3px] text-[8.5px] font-medium tracking-[4px] text-[#3a3028] uppercase text-center leading-none pl-[4px]">
              THE DATE CAFÉ
            </small>
          </a>

          {/* Zone 2: Concise single-line pill navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-[#f2eae0]/75 p-1 border border-[#e5d9ca]/70"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#fbf8f3] text-[#9a5a42] shadow-[0_6px_14px_-10px_rgba(27,22,18,0.38)]'
                      : 'text-[#3a3028] hover:text-[#9a5a42] hover:bg-[#fbf8f3]/60'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleBookClick}
              className="btn-sheen hidden md:inline-flex items-center justify-center rounded-full border border-[#9a5a42] bg-[#9a5a42] px-6 py-2.5 text-[13px] font-medium text-[#fbf8f3] transition-all duration-200 hover:bg-[#74402d] hover:border-[#74402d] hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-12px_rgba(116,64,45,0.7)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {savedCount > 0 ? `Book a Table (${savedCount})` : 'Book a Table'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f2eae0] text-[#1b1612] transition-colors hover:bg-[#e8dccd] hover:text-[#9a5a42] md:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="pointer-events-auto menu-ledger-item mx-auto mt-2 max-w-6xl rounded-[28px] border border-[#dfd1bf] bg-[#fbf8f3]/98 backdrop-blur-xl px-4 py-4 shadow-[0_22px_46px_-20px_rgba(27,22,18,0.34)] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-base font-medium text-[#1b1612] transition-colors hover:bg-[#f2eae0] hover:text-[#9a5a42]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleBookClick}
              className="btn-sheen mt-3 inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#9a5a42] px-6 py-3 text-sm font-medium text-[#fbf8f3] transition-colors hover:bg-[#74402d] cursor-pointer"
            >
              {savedCount > 0 ? `Book a Table (${savedCount} saved)` : 'Book a Table'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
