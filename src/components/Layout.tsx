import { Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { InstallPromptBanner } from './InstallPromptBanner';
import { OfflineBanner } from './OfflineBanner';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/landmarks', label: 'Landmarks', end: false },
  { to: '/cultural-destinations', label: 'Cultural Destinations', end: false },
  { to: '/commercial-development', label: 'Commercial Progress', end: false },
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
            className="flex items-center gap-3"
          >
            <img
              src="/favicon.svg"
              alt="Acadiana Visuals emblem"
              className="h-8 w-8 rounded-md border border-slate-200"
            />
            <span className="font-editorial text-lg font-bold tracking-tight text-[#0B1320]">
              Acadiana Visuals
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? 'border-b-2 border-[#0052CC] pb-0.5 text-[#0B1320]'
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
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-[#0B1320] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-slate-200 bg-[#F1F5F9] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#0052CC] text-white'
                        : 'text-[#0B1320] hover:bg-white'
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

      <footer className="border-t border-slate-200 bg-[#F1F5F9] text-[#475569]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-6">
            <span className="font-editorial text-lg font-bold text-[#0B1320]">
              Acadiana Visuals
            </span>
            <p className="mt-2 max-w-md text-sm leading-relaxed">
              Regional photography and local progress updates from Lafayette, Breaux Bridge, and
              the surrounding Acadiana parishes.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1320]">
              Sections
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/landmarks" className="hover:text-[#0052CC]">
                  Local Landmarks
                </Link>
              </li>
              <li>
                <Link to="/cultural-destinations" className="hover:text-[#0052CC]">
                  Cultural Destinations
                </Link>
              </li>
              <li>
                <Link to="/commercial-development" className="hover:text-[#0052CC]">
                  Commercial Progress
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1320]">
              Offline App
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              Installable on mobile and desktop for offline reading of saved stories.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              © {new Date().getFullYear()} Acadiana Visuals
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
