import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { ResponsiveR2Image } from '../components/ResponsiveR2Image';
import { ARCHIVE_ENTRIES, CATEGORIES, getEntriesByCategory } from '../data/catalog';

const CATEGORY_CTA: Record<string, string> = {
  landmarks: 'Browse landmarks',
  'cultural-destinations': 'Browse cultural spots',
  'commercial-development': 'View build updates',
};

const TOP_RULE: Record<string, string> = {
  landmarks: 'border-[#0B1320]',
  'cultural-destinations': 'border-[#0052CC]',
  'commercial-development': 'border-[#D97706]',
};

export function HomePage() {
  const leadFeatureId = ARCHIVE_ENTRIES.find((entry) => entry.heroImage)?.id;
  const additionalFeatured = ARCHIVE_ENTRIES.filter(
    (entry) => entry.featured && entry.id !== leadFeatureId,
  );
  const commercialEntries = getEntriesByCategory('commercial-development').slice(0, 5);

  return (
    <div>
      <HeroSection />

      {/* Section Directory — Top Hairline Rules Instead of Boxed Cards */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            {CATEGORIES.map((category) => {
              const count = getEntriesByCategory(category.id).length;

              return (
                <div
                  key={category.id}
                  className={`border-t-2 pt-5 ${TOP_RULE[category.id] ?? 'border-[#0B1320]'}`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-xl font-bold text-[#0B1320]">
                      <Link to={category.route} className="hover:text-[#0052CC]">
                        {category.title}
                      </Link>
                    </h2>
                    {count > 0 && (
                      <span className="text-xs text-slate-500">
                        {count} {count === 1 ? 'story' : 'stories'}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {category.description}
                  </p>

                  <div className="mt-4">
                    <Link
                      to={category.route}
                      className="text-sm font-medium text-[#0052CC] hover:underline"
                    >
                      {CATEGORY_CTA[category.id] ?? 'View section'} →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Featured Stories (only rendered when more stories exist beyond the lead) */}
      {additionalFeatured.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1320]">More features</h2>

            <div className="mt-8 divide-y divide-slate-200">
              {additionalFeatured.map((entry) => (
                <article
                  key={entry.id}
                  className="grid items-start gap-8 py-8 first:pt-0 lg:grid-cols-12"
                >
                  {entry.heroImage && (
                    <Link
                      to={`/${entry.category}/${entry.slug}`}
                      className="block overflow-hidden bg-[#F1F5F9] lg:col-span-5"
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
                    <p className="text-xs text-[#475569]">
                      {entry.municipality}, {entry.parish} · {entry.documentedDate}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold text-[#0B1320]">
                      <Link
                        to={`/${entry.category}/${entry.slug}`}
                        className="hover:text-[#0052CC]"
                      >
                        {entry.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#475569]">
                      {entry.summary}
                    </p>
                    <div className="mt-4">
                      <Link
                        to={`/${entry.category}/${entry.slug}`}
                        className="text-sm font-medium text-[#0052CC] hover:underline"
                      >
                        Read {entry.title} →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Commercial Construction Log Table (only shown once commercial builds are published) */}
      {commercialEntries.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#0B1320]">
                  Commercial construction updates
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Ground and aerial progress across Acadiana corridors.
                </p>
              </div>
              <Link
                to="/commercial-development"
                className="text-sm font-medium text-[#0052CC] hover:underline"
              >
                All build updates →
              </Link>
            </div>

            <div className="mt-8 overflow-x-auto border-t border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs uppercase tracking-wider text-[#475569]">
                  <tr>
                    <th className="py-3 pr-4 font-semibold">Project</th>
                    <th className="py-3 pr-4 font-semibold">Corridor</th>
                    <th className="py-3 pr-4 font-semibold">Phase</th>
                    <th className="py-3 text-right font-semibold">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {commercialEntries.map((project) => (
                    <tr key={project.id} className="hover:bg-[#F8FAFC]">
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
          </div>
        </section>
      )}
    </div>
  );
}
