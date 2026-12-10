import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { ResponsiveR2Image } from '../components/ResponsiveR2Image';
import { ARCHIVE_ENTRIES, CATEGORIES, getEntriesByCategory } from '../data/catalog';

const CATEGORY_CTA: Record<string, string> = {
  landmarks: 'See local landmarks',
  'cultural-destinations': 'See cultural destinations',
  'commercial-development': 'See commercial builds',
};

export function HomePage() {
  const featuredEntries = ARCHIVE_ENTRIES.filter((entry) => entry.featured);
  const commercialEntries = getEntriesByCategory('commercial-development').slice(0, 5);

  return (
    <div>
      <HeroSection />

      {/* Editorial Category Directory (Structured List instead of Card Grid) */}
      <section className="border-b border-slate-200 bg-[#F1F5F9]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold tracking-tight text-[#0B1320] sm:text-3xl">
                Browse by section
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Every location and build is organized by parish, coordinates, and update date.
              </p>
            </div>

            <div className="divide-y divide-slate-300/80 border-t border-slate-300/80 lg:col-span-8 lg:border-t-0">
              {CATEGORIES.map((category) => {
                const count = getEntriesByCategory(category.id).length;

                return (
                  <div
                    key={category.id}
                    className="flex flex-col justify-between gap-4 py-6 first:pt-0 sm:flex-row sm:items-start"
                  >
                    <div className="max-w-lg">
                      <div className="flex items-baseline gap-3">
                        <h3 className="text-lg font-bold text-[#0B1320]">
                          <Link to={category.route} className="hover:text-[#0052CC]">
                            {category.title}
                          </Link>
                        </h3>
                        <span className="font-mono text-xs text-[#475569]">
                          {count} {count === 1 ? 'story' : 'stories'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {category.description}
                      </p>
                    </div>

                    <Link
                      to={category.route}
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
                    >
                      {CATEGORY_CTA[category.id] ?? 'Open section'}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories (Full-Width Editorial Block) */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1320] sm:text-3xl">
              Featured stories
            </h2>
            <Link
              to="/cultural-destinations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
            >
              See all cultural destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {featuredEntries.length > 0 ? (
            <div className="mt-8 divide-y divide-slate-200">
              {featuredEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="grid items-start gap-8 py-8 first:pt-0 lg:grid-cols-12"
                >
                  {entry.heroImage && (
                    <Link
                      to={`/${entry.category}/${entry.slug}`}
                      className="block overflow-hidden rounded-lg border border-slate-200 bg-[#F1F5F9] lg:col-span-5"
                    >
                      <ResponsiveR2Image
                        src={entry.heroImage}
                        alt={entry.heroImageAlt ?? entry.title}
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        widths={[640]}
                        defaultWidth={640}
                        loading="lazy"
                        className="h-auto w-full object-cover"
                      />
                    </Link>
                  )}
                  <div className={entry.heroImage ? 'lg:col-span-7' : 'lg:col-span-12'}>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                      <MapPin className="h-3.5 w-3.5 text-[#0052CC]" />
                      {entry.municipality}, {entry.parish}
                      <span className="font-mono text-slate-400">({entry.documentedDate})</span>
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-[#0B1320]">
                      <Link
                        to={`/${entry.category}/${entry.slug}`}
                        className="hover:text-[#0052CC]"
                      >
                        {entry.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#475569]">
                      {entry.summary}
                    </p>
                    <div className="mt-5">
                      <Link
                        to={`/${entry.category}/${entry.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
                      >
                        Read {entry.title}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-[#475569]">
              No featured stories are published yet. New local features will appear here as they
              are added.
            </p>
          )}
        </div>
      </section>

      {/* Commercial Construction Log (Structured Table) */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0B1320] sm:text-3xl">
                Commercial construction log
              </h2>
              <p className="mt-1.5 text-sm text-[#475569]">
                Active ground and aerial progress updates across Acadiana corridors.
              </p>
            </div>
            <Link
              to="/commercial-development"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:underline"
            >
              View commercial tracker
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {commercialEntries.length > 0 ? (
            <div className="mt-8 overflow-x-auto border-t border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs uppercase tracking-wider text-[#475569]">
                  <tr>
                    <th className="py-3 pr-4 font-semibold">Project</th>
                    <th className="py-3 pr-4 font-semibold">Corridor</th>
                    <th className="py-3 pr-4 font-semibold">Phase</th>
                    <th className="py-3 font-semibold text-right">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {commercialEntries.map((project) => (
                    <tr key={project.id} className="hover:bg-[#F1F5F9]">
                      <td className="py-4 pr-4 font-semibold text-[#0B1320]">
                        <Link
                          to={`/${project.category}/${project.slug}`}
                          className="hover:text-[#0052CC]"
                        >
                          {project.title}
                        </Link>
                      </td>
                      <td className="py-4 pr-4 text-[#475569]">{project.corridor}</td>
                      <td className="py-4 pr-4 text-[#475569]">{project.phase}</td>
                      <td className="py-4 text-right font-mono font-semibold text-[#D97706]">
                        {project.progressPercent ?? 0}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-6 border-t border-slate-200 pt-6 text-sm text-[#475569]">
              No commercial builds are logged yet. Verified corridor updates will be listed in this
              table once added.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
