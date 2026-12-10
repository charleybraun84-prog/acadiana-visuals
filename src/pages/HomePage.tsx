import { ArrowRight, HardHat, Landmark, MapPinned, Theater } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EntryCard } from '../components/EntryCard';
import { HeroSection } from '../components/HeroSection';
import { ARCHIVE_ENTRIES, CATEGORIES, getEntriesByCategory } from '../data/catalog';
import type { CategoryId } from '../types/archive';

const CATEGORY_ICONS: Record<CategoryId, typeof Landmark> = {
  landmarks: Landmark,
  'cultural-destinations': Theater,
  'commercial-development': HardHat,
};

export function HomePage() {
  const featuredEntries = ARCHIVE_ENTRIES.filter((entry) => entry.featured);
  const commercialEntries = getEntriesByCategory('commercial-development').slice(0, 3);

  return (
    <div>
      <HeroSection />

      {/* Structured 3-Pillar Category Routing Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0052CC]">
              Structured Archive Channels
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0B1320]">
              Explore by Civic Category
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#475569]">
            Every dossier is indexed by parish, coordinates, documentation date, and build phase
            where applicable.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const count = getEntriesByCategory(category.id).length;

            return (
              <Link
                key={category.id}
                to={category.route}
                className="group flex flex-col justify-between rounded-2xl border border-[#0B1320]/10 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#0052CC] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1320] ${
                        category.id === 'commercial-development'
                          ? 'text-[#F59E0B]'
                          : 'text-[#60A5FA]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#0B1320]">
                      {count} Records
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#0B1320] group-hover:text-[#0052CC]">
                    {category.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#0052CC]">
                    {category.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1320] group-hover:text-[#0052CC]">
                  Open Channel
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Regional Dossiers */}
      <section className="border-y border-[#0B1320]/10 bg-[#F1F5F9]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0052CC]">
                Featured Field Dispatches
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0B1320]">
                Highlighted Regional Documentation
              </h2>
            </div>
            <Link
              to="/landmarks"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0043A8]"
            >
              View All Landmarks
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredEntries.length > 0 ? (
              featuredEntries.map((entry) => <EntryCard key={entry.id} entry={entry} />)
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="text-base font-semibold text-[#0B1320]">
                  No featured dispatches published yet
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  Verified field records will appear here once added to the archive catalog.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Active Commercial Development Tracker */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D97706]">
              Corridor Infrastructure Watch
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0B1320]">
              Commercial Construction &amp; Development
            </h2>
          </div>
          <Link
            to="/commercial-development"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0043A8]"
          >
            All {getEntriesByCategory('commercial-development').length} Tracked Sites
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {commercialEntries.length > 0 ? (
            commercialEntries.map((project) => (
              <Link
                key={project.id}
                to={`/${project.category}/${project.slug}`}
                className="flex flex-col justify-between rounded-2xl border border-[#0B1320]/10 bg-white p-6 shadow-xs transition hover:border-[#0052CC]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-mono text-[#475569]">
                      <MapPinned className="h-3.5 w-3.5 text-[#D97706]" />
                      {project.corridor}
                    </span>
                    <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 font-semibold text-[#0B1320]">
                      {project.phase}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#0B1320]">{project.title}</h3>
                  <p className="mt-1.5 text-sm text-[#475569]">{project.subtitle}</p>
                </div>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#475569]">Completion Progress</span>
                    <span
                      className={`font-mono ${
                        project.progressPercent === 100 ? 'text-[#0052CC]' : 'text-[#D97706]'
                      }`}
                    >
                      {project.progressPercent}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0B1320]/10">
                    <div
                      className={`h-full rounded-full ${
                        project.progressPercent === 100 ? 'bg-[#0052CC]' : 'bg-[#D97706]'
                      }`}
                      style={{ width: `${project.progressPercent ?? 0}%` }}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-[#475569]">
                    Est. Delivery: {project.estimatedCompletion}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-[#F1F5F9] p-10 text-center">
              <p className="text-base font-semibold text-[#0B1320]">
                No commercial development projects logged yet
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Verified construction progress trackers will appear here once added.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
