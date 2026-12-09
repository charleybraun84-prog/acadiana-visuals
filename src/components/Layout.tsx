import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { InstallPromptBanner } from './InstallPromptBanner';
import { OfflineBanner } from './OfflineBanner';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/landmarks', label: 'Landmarks', end: false },
  { to: '/cultural-destinations', label: 'Cultural', end: false },
  { to: '/commercial-development', label: 'Commercial', end: false },
];

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F3EF] text-[#1C1B1A]">
      <InstallPromptBanner />
      <OfflineBanner />

      <header className="sticky top-0 z-40 border-b border-stone-300/80 bg-[#F5F3EF]">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 sm:px-6">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="font-heading text-lg font-bold tracking-tight text-[#1C1B1A] transition hover:text-[#C87332]"
          >
            Acadiana Visuals
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `text-sm transition ${
                    isActive
                      ? 'border-b-2 border-[#C87332] pb-0.5 font-medium text-[#1C1B1A]'
                      : 'text-[#57534E] decoration-[#C87332] underline-offset-4 hover:text-[#1C1B1A] hover:underline'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="text-sm font-medium text-[#1C1B1A] underline decoration-stone-400 underline-offset-4 md:hidden"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-stone-300/80 bg-[#F5F3EF] px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `py-1 text-sm transition ${
                      isActive
                        ? 'border-l-2 border-[#C87332] pl-3 font-medium text-[#1C1B1A]'
                        : 'text-[#57534E] hover:text-[#1C1B1A]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-stone-300 bg-[#EBE8E1] py-16 text-[#1C1B1A] sm:py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <p className="font-heading text-lg font-bold tracking-tight text-[#1C1B1A]">
            Acadiana Visuals
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
            Independent regional media and civic documentation chronicling South Louisiana’s
            built heritage, cultural venues, and commercial infrastructure development.
          </p>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm">
            <Link
              to="/landmarks"
              className="text-[#1C1B1A] decoration-[#C87332] underline-offset-4 hover:underline"
            >
              Local Landmarks
            </Link>
            <Link
              to="/cultural-destinations"
              className="text-[#1C1B1A] decoration-[#C87332] underline-offset-4 hover:underline"
            >
              Cultural Destinations
            </Link>
            <Link
              to="/commercial-development"
              className="text-[#1C1B1A] decoration-[#C87332] underline-offset-4 hover:underline"
            >
              Commercial Construction &amp; Development
            </Link>
          </div>

          <p className="mt-10 border-t border-stone-300/80 pt-6 text-xs text-[#57534E]">
            © {new Date().getFullYear()} Acadiana Visuals · South Louisiana Civic Archive ·
            Installable Offline PWA
          </p>
        </div>
      </footer>
    </div>
  );
}
