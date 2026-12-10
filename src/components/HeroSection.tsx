import { ArrowRight, Building2, Compass, HardHat, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ARCHIVE_ENTRIES } from '../data/catalog';

export function HeroSection() {
  const landmarkCount = ARCHIVE_ENTRIES.filter((e) => e.category === 'landmarks').length;
  const culturalCount = ARCHIVE_ENTRIES.filter(
    (e) => e.category === 'cultural-destinations',
  ).length;
  const commercialCount = ARCHIVE_ENTRIES.filter(
    (e) => e.category === 'commercial-development',
  ).length;
  const parishCount = new Set(ARCHIVE_ENTRIES.map((e) => e.parish)).size;

  return (
    <section className="relative overflow-hidden bg-[#0F171A] text-[#F6F4EF]">
      {/* Subtle architectural grid & ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(200,138,43,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,138,43,0.18) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#C88A2B]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#2E5A4C]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C88A2B]/40 bg-[#C88A2B]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#e6b35c]">
              <Compass className="h-3.5 w-3.5" />
              South Louisiana Civic &amp; Visual Archive
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Documenting Acadiana’s{' '}
              <span className="text-[#C88A2B]">Landmarks, Culture &amp; Growth</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              <strong>Acadiana Visuals</strong> is an independent regional media and civic
              documentation platform preserving architectural heritage, living cultural spaces, and
              chronological commercial construction milestones across the Acadiana corridor.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/landmarks"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C88A2B] px-5 py-3 text-sm font-semibold text-[#0F171A] shadow-sm transition hover:bg-[#dca03f]"
              >
                <Landmark className="h-4 w-4" />
                Explore Landmarks
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/commercial-development"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-[#F6F4EF] transition hover:border-[#C88A2B]/60 hover:bg-white/10"
              >
                <HardHat className="h-4 w-4 text-[#C88A2B]" />
                Track Commercial Progress
              </Link>
            </div>
          </div>

          {/* Telemetry & Coverage Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#172429]/90 p-6 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#C88A2B]">
                    Field Registry Index
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-white">
                    Active Regional Coverage
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  PWA Offline Ready
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-xs text-slate-400">Local Landmarks</p>
                  <p className="mt-1 text-2xl font-bold text-white">{landmarkCount}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Historic &amp; civic sites</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-xs text-slate-400">Cultural Hubs</p>
                  <p className="mt-1 text-2xl font-bold text-white">{culturalCount}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Heritage &amp; arts venues</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-xs text-slate-400">Commercial Builds</p>
                  <p className="mt-1 text-2xl font-bold text-[#C88A2B]">{commercialCount}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Active corridor trackers</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-mono text-xs text-slate-400">Parishes Covered</p>
                  <p className="mt-1 text-2xl font-bold text-white">{parishCount}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">Acadiana heartland</p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#C88A2B]/30 bg-[#C88A2B]/10 px-4 py-3 text-xs text-[#F6F4EF]">
                <span className="inline-flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#C88A2B]" />
                  Baseline coordinates &amp; milestone logs cached locally
                </span>
                <Link
                  to="/cultural-destinations"
                  className="font-semibold text-[#e6b35c] hover:underline"
                >
                  Browse →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
