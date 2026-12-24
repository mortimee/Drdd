import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { PageRoute, SITE_INFO } from '../data/siteContent';

interface HeaderProps {
  activePage: PageRoute;
  activeSection: 'home' | 'about';
  onNavigate: (page: PageRoute, section?: 'about') => void;
}

export function Header({ activePage, activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'home',
      label: 'Home',
      isActive: activePage === 'home' && activeSection === 'home',
      onClick: () => onNavigate('home'),
    },
    {
      id: 'about',
      label: 'About',
      isActive: activePage === 'home' && activeSection === 'about',
      onClick: () => onNavigate('home', 'about'),
    },
    {
      id: 'services',
      label: 'Services',
      isActive: activePage === 'services',
      onClick: () => onNavigate('services'),
    },
    {
      id: 'contact',
      label: 'Contact',
      isActive: activePage === 'contact',
      onClick: () => onNavigate('contact'),
    },
  ];

  const handleMobileSelect = (callback: () => void) => {
    setMobileMenuOpen(false);
    callback();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0D12]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer font-display text-xl font-semibold tracking-tight text-white transition-colors hover:text-[#DFBE7B] whitespace-nowrap shrink-0"
        >
          {SITE_INFO.brandName}
        </button>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={item.isActive ? 'page' : undefined}
              className={`cursor-pointer border-b py-1 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                item.isActive
                  ? 'border-[#C59B4E] text-white'
                  : 'border-transparent text-slate-300 hover:border-white/30 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary call action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE_INFO.phoneHref}
            className="hidden items-center gap-2 rounded-md bg-[#C59B4E] px-4 py-2 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-[#DFBE7B] whitespace-nowrap shrink-0 md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">Call {SITE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-white/15 text-slate-100 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0A0D12] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMobileSelect(item.onClick)}
                aria-current={item.isActive ? 'page' : undefined}
                className={`flex min-h-11 w-full cursor-pointer items-center rounded-md px-3 py-2 text-left text-base font-medium transition-colors ${
                  item.isActive
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={SITE_INFO.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#C59B4E] px-4 py-2.5 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-[#DFBE7B]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
