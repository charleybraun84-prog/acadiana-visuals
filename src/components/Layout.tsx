import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { InstallPromptBanner } from './InstallPromptBanner';
import { OfflineBanner } from './OfflineBanner';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/landmarks', label: 'Landmarks', end: false },
  { to: '/cultural-destinations', label: 'Cultural', end: false },
  { to: '/commercial-development', label: 'Commercial', end: false },
];

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1320]">
      <InstallPromptBanner />
      <OfflineBanner />

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="font-editorial text-xl font-bold tracking-tight text-[#0B1320]"
          >
            Acadiana Visuals
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `text-sm transition ${
                    isActive
                      ? 'font-semibold text-[#0052CC]'
                      : 'text-[#475569] hover:text-[#0B1320]'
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
            className="text-sm font-medium text-[#0B1320] underline underline-offset-4 md:hidden"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              <NavLink
                to="/"
                end
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm ${isActive ? 'font-semibold text-[#0052CC]' : 'text-[#475569]'}`
                }
              >
                Home
              </NavLink>
              {NAV_ITEMS.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-sm ${isActive ? 'font-semibold text-[#0052CC]' : 'text-[#475569]'}`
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

      <footer className="border-t border-slate-200 bg-[#F8FAFC] text-[#475569]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-editorial text-base font-bold text-[#0B1320]">Acadiana Visuals</p>
            <p className="mt-1 text-xs text-[#475569]">
              Lafayette, Breaux Bridge, and the surrounding Acadiana parishes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <Link to="/landmarks" className="hover:text-[#0052CC]">
              Landmarks
            </Link>
            <Link to="/cultural-destinations" className="hover:text-[#0052CC]">
              Cultural Destinations
            </Link>
            <Link to="/commercial-development" className="hover:text-[#0052CC]">
              Commercial Progress
            </Link>
            <span className="text-slate-400">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
