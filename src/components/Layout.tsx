import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { InstallPromptBanner } from './InstallPromptBanner';
import { OfflineBanner } from './OfflineBanner';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  {
    to: '/landmarks',
    label: 'Landmarks',
    activeClass: 'bg-[#F0FDFA] text-[#0F766E]',
  },
  {
    to: '/cultural-destinations',
    label: 'Cultural',
    activeClass: 'bg-[#EFF6FF] text-[#1D4ED8]',
  },
  {
    to: '/commercial-development',
    label: 'Commercial',
    activeClass: 'bg-[#FFFBEB] text-[#B45309]',
  },
];

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#0F172A]">
      <InstallPromptBanner />
      <OfflineBanner />

      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5"
          >
            <span className="inline-block h-3.5 w-3.5 rounded-sm bg-[#1D4ED8]" />
            <span className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
              Acadiana Visuals
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            {NAV_ITEMS.map(({ to, label, activeClass }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? activeClass
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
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
            className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold text-[#0F172A] md:hidden"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              <NavLink
                to="/"
                end
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold ${
                    isActive ? 'bg-[#0F172A] text-white' : 'text-slate-700'
                  }`
                }
              >
                Home
              </NavLink>
              {NAV_ITEMS.map(({ to, label, activeClass }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-semibold ${
                      isActive ? activeClass : 'text-slate-700'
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

      <footer className="bg-[#0F172A] text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-3 w-3 rounded-sm bg-[#38BDF8]" />
              <p className="font-display text-lg font-bold text-white">Acadiana Visuals</p>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Lafayette, Breaux Bridge, and the surrounding Acadiana parishes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
            <Link to="/landmarks" className="text-teal-300 hover:text-white">
              Landmarks
            </Link>
            <Link to="/cultural-destinations" className="text-sky-300 hover:text-white">
              Cultural Destinations
            </Link>
            <Link to="/commercial-development" className="text-amber-300 hover:text-white">
              Commercial Progress
            </Link>
            <span className="text-slate-500">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
