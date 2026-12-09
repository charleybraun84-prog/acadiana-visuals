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
    <div className="flex min-h-screen flex-col bg-[#F6F4EF] text-[#0F171A]">
      <InstallPromptBanner />
      <OfflineBanner />

      <header className="sticky top-0 z-40 border-b border-[#0F171A]/10 bg-[#F6F4EF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <img
              src="/favicon.svg"
              alt="Acadiana Visuals emblem"
              className="h-9 w-9 rounded-xl border border-[#0F171A]/15 shadow-xs"
            />
            <div>
              <span className="font-editorial block text-base font-bold leading-none tracking-tight text-[#0F171A]">
                Acadiana Visuals
              </span>
              <span className="font-mono mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-[#2E5A4C]">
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
                      ? 'bg-[#0F171A] text-[#F6F4EF] shadow-xs'
                      : 'text-slate-700 hover:bg-[#0F171A]/5 hover:text-[#0F171A]'
                  }`
                }
              >
                <Icon className="h-4 w-4 text-[#C88A2B]" />
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-xl border border-[#0F171A]/15 bg-white p-2 text-[#0F171A] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-[#0F171A]/10 bg-[#F6F4EF] px-4 py-3 md:hidden"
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
                        ? 'bg-[#0F171A] text-[#F6F4EF]'
                        : 'bg-white/70 text-[#0F171A] hover:bg-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 text-[#C88A2B]" />
                  {label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#0F171A]/10 bg-[#0F171A] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="" className="h-8 w-8 rounded-lg" />
              <span className="font-editorial text-lg font-bold text-[#F6F4EF]">
                Acadiana Visuals
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Regional media and civic documentation chronicling South Louisiana’s built heritage,
              cultural venues, and commercial infrastructure development.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C88A2B]">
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
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C88A2B]">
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
