import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';
import { Button } from '../ui/Button';

/**
 * Sticky, accessible site navigation with responsive mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F8FAFC] transition-opacity hover:opacity-90"
          aria-label={`${PROFILE.name} — Back to top`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#3B82F6]/35 bg-[#3B82F6]/10 font-mono text-xs font-semibold text-[#3B82F6]">
            {PROFILE.shortName}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-slate-800/50 hover:text-[#F8FAFC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button href="#contact" variant="primary" size="sm">
            Get in touch
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-[#111827] p-2 text-[#94A3B8] transition-colors hover:text-[#F8FAFC] md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-slate-800/80 bg-[#0B1120] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-slate-800/50 hover:text-[#F8FAFC]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 border-t border-slate-800/80 pt-3">
              <Button
                href="#contact"
                variant="primary"
                size="md"
                className="w-full"
                onClick={closeMenu}
              >
                Get in touch
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
