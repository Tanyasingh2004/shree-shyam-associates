import { useState } from 'react';
import { Menu, X, CalendarCheck } from 'lucide-react';
import logoEmblem from '../assets/logo-emblem.png';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookSiteVisit }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D24]"
        >
          <img
            src={logoEmblem}
            alt="Shree Shyam Associates emblem"
            width="48"
            height="48"
            className="h-12 w-12 shrink-0 rounded-full object-cover shadow-sm ring-1 ring-[#1B4D24]/15 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-tight text-[#14532D] sm:text-xl">
              Shree Shyam Associates
            </span>
            <span className="text-[11px] font-medium tracking-widest text-[#C8A24A] uppercase">
              Your Trusted Real Estate Partner
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1A1F1C]/85 transition-colors hover:text-[#1B4D24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D24]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBookSiteVisit}
            className="hidden min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#1B4D24] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#14532D] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A] sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
            Book Site Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-emerald-950/15 text-[#1A1F1C] transition-colors hover:bg-[#F8FAF8] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-emerald-950/10 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-[#1A1F1C] transition-colors hover:bg-[#F8FAF8] hover:text-[#1B4D24]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookSiteVisit();
              }}
              className="mt-3 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B4D24] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#14532D]"
            >
              <CalendarCheck className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
              Book Site Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
