import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#curriculum', label: 'Програма' },
  { href: '#video-studio', label: 'Відеокурс' },
  { href: '#simulator', label: 'Симулятор' },
  { href: '#labs', label: 'Практикум' },
  { href: '#instructor', label: 'Викладач' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F6F6F4]/92 backdrop-blur-md border-b border-black/8">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-[15px] sm:text-base font-bold tracking-tight text-[#0D1117] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
        >
          МСТ · ШІ для дизайнерів
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Головна навігація"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0D1117] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#video-studio"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Дивитись лекції
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Закрити меню' : 'Відкрити меню'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 text-[#0D1117] hover:bg-black/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-black/8 bg-[#F6F6F4] px-5 py-4 space-y-3">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#0D1117] hover:bg-black/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#video-studio"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
          >
            Дивитись лекції
          </a>
        </div>
      )}
    </header>
  );
}
