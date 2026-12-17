import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { ResponsiveR2Image } from '../components/ResponsiveR2Image';
import { ARCHIVE_ENTRIES, CATEGORIES, getEntriesByCategory } from '../data/catalog';
import type { CategoryId } from '../types/archive';

const CATEGORY_CTA: Record<CategoryId, string> = {
  landmarks: 'Browse landmarks',
  'cultural-destinations': 'Browse cultural spots',
  'commercial-development': 'View build updates',
};

const SECTION_CARD_STYLE: Record<
  CategoryId,
  { card: string; badge: string; link: string }
> = {
  landmarks: {
    card: 'bg-[#F0FDFA] border-[#0F766E]/20 hover:border-[#0F766E]',
    badge: 'bg-[#0F766E] text-white',
    link: 'text-[#0F766E]',
  },
  'cultural-destinations': {
    card: 'bg-[#EFF6FF] border-[#1D4ED8]/20 hover:border-[#1D4ED8]',
    badge: 'bg-[#1D4ED8] text-white',
    link: 'text-[#1D4ED8]',
  },
  'commercial-development': {
    card: 'bg-[#FFFBEB] border-[#D97706]/25 hover:border-[#D97706]',
    badge: 'bg-[#D97706] text-white',
    link: 'text-[#B45309]',
  },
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

      {/* Color-Coded Magazine Sections */}
      <section className="bg-[#FAFAF9] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                Explore the magazine
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Three sections covering local places, culture, and active builds across Acadiana.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CATEGORIES.map((category) => {
              const count = getEntriesByCategory(category.id).length;
              const style = SECTION_CARD_STYLE[category.id];

              return (
                <Link
                  key={category.id}
                  to={category.route}
                  className={`group flex flex-col justify-between rounded-xl border p-6 transition hover:-translate-y-0.5 hover:shadow-md ${style.card}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${style.badge}`}
                      >
                        {category.shortTitle}
                      </span>
                      {count > 0 && (
                        <span className="font-mono text-xs font-medium text-slate-600">
                          {count} {count === 1 ? 'story' : 'stories'}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-5 text-xl font-bold text-[#0F172A]">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {category.description}
                    </p>
                  </div>

                  <span
                    className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${style.link}`}
                  >
                    {CATEGORY_CTA[category.id]}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Featured Stories (only rendered when more stories exist beyond the lead cover) */}
      {additionalFeatured.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              More stories
            </h2>

            <div className="mt-8 divide-y divide-slate-200">
              {additionalFeatured.map((entry) => (
                <article
                  key={entry.id}
                  className="grid items-start gap-8 py-8 first:pt-0 lg:grid-cols-12"
                >
                  {entry.heroImage && (
                    <Link
                      to={`/${entry.category}/${entry.slug}`}
                      className="block overflow-hidden rounded-xl bg-slate-100 lg:col-span-5"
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
                    <p className="text-xs font-medium text-slate-500">
                      {entry.municipality}, {entry.parish} · {entry.documentedDate}
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-bold text-[#0F172A]">
                      <Link
                        to={`/${entry.category}/${entry.slug}`}
                        className="hover:text-[#1D4ED8]"
                      >
                        {entry.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
                      {entry.summary}
                    </p>
                    <div className="mt-4">
                      <Link
                        to={`/${entry.category}/${entry.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Read {entry.title}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Commercial Construction Table (shown once builds are logged) */}
      {commercialEntries.length > 0 && (
        <section className="border-t border-slate-200 bg-[#FFFBEB]/50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  Commercial construction updates
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Ground and aerial progress across Acadiana corridors.
                </p>
              </div>
              <Link
                to="/commercial-development"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B45309] hover:underline"
              >
                All build updates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-amber-200/80 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-[#FFFBEB] text-xs uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Project</th>
                    <th className="px-4 py-3 font-semibold">Corridor</th>
                    <th className="px-4 py-3 font-semibold">Phase</th>
                    <th className="px-4 py-3 text-right font-semibold">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {commercialEntries.map((project) => (
                    <tr key={project.id} className="hover:bg-[#FFFBEB]/40">
                      <td className="px-4 py-4 font-semibold text-[#0F172A]">
                        <Link
                          to={`/${project.category}/${project.slug}`}
                          className="hover:text-[#1D4ED8]"
                        >
                          {project.title}
                        </Link>
                      </td>
                      <td className="px-4 py-4 text-slate-600">{project.corridor}</td>
                      <td className="px-4 py-4 text-slate-600">{project.phase}</td>
                      <td className="px-4 py-4 text-right font-mono font-semibold text-[#D97706]">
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
