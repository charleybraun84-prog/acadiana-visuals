import { Compass, HardHat, Landmark, Menu, Theater, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { InstallPromptBanner } from './InstallPromptBanner';
import { OfflineBanner } from './OfflineBanner';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: Compass, end: true },
  { to: '/landmarks', label: 'Local Landmarks', icon: Landmark, end: false },
  { to: '/cultural-destinations', label: 'Cultural Destinations', icon: Theater, end: false },
  {
    to: '/commercial-development',
    label: 'Commercial Progress',
    icon: HardHat,
    end: false,
  },
];

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#0B1320]">
      <InstallPromptBanner />
      <OfflineBanner />

      <header className="sticky top-0 z-40 border-b border-[#0B1320]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <img
              src="/favicon.svg"
              alt="Acadiana Visuals emblem"
              className="h-9 w-9 rounded-xl border border-[#0B1320]/15 shadow-xs"
            />
            <div>
              <span className="font-editorial block text-base font-bold leading-none tracking-tight text-[#0B1320]">
                Acadiana Visuals
              </span>
              <span className="font-mono mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-[#0052CC]">
                Civic Documentation PWA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#0052CC] text-white shadow-xs'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0B1320]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-4 w-4 ${
                        isActive
                          ? 'text-white'
                          : to === '/commercial-development'
                            ? 'text-[#D97706]'
                            : 'text-[#0052CC]'
                      }`}
                    />
                    {label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-xl border border-[#0B1320]/15 bg-white p-2 text-[#0B1320] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-[#0B1320]/10 bg-[#F1F5F9] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#0052CC] text-white'
                        : 'bg-white text-[#0B1320] hover:bg-white/80'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`h-4 w-4 ${
                          isActive
                            ? 'text-white'
                            : to === '/commercial-development'
                              ? 'text-[#D97706]'
                              : 'text-[#0052CC]'
                        }`}
                      />
                      {label}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#0B1320]/10 bg-[#0B1320] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" />
              <span className="font-editorial text-lg font-bold text-white">
                Acadiana Visuals
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Regional media and civic documentation chronicling South Louisiana’s built heritage,
              cultural venues, and commercial infrastructure development.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
              Documentation Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/landmarks" className="hover:text-white">
                  Local Landmarks
                </Link>
              </li>
              <li>
                <Link to="/cultural-destinations" className="hover:text-white">
                  Cultural Destinations
                </Link>
              </li>
              <li>
                <Link to="/commercial-development" className="hover:text-white">
                  Commercial Construction &amp; Development
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#60A5FA]">
              Standalone PWA
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              Installable for offline field viewing with service worker asset caching and
              structured parish indexing.
            </p>
            <p className="font-mono mt-4 text-xs text-slate-500">
              © {new Date().getFullYear()} Acadiana Visuals · South Louisiana
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
