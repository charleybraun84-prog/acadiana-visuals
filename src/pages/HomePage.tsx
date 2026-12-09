import { Link } from 'react-router-dom';
import { EntryCard } from '../components/EntryCard';
import { HeroSection } from '../components/HeroSection';
import { ARCHIVE_ENTRIES, CATEGORIES, getEntriesByCategory } from '../data/catalog';

export function HomePage() {
  const featuredEntries = ARCHIVE_ENTRIES.filter((entry) => entry.featured);
  const commercialEntries = getEntriesByCategory('commercial-development').slice(0, 3);

  return (
    <div>
      <HeroSection />

      {/* Structured 3-Pillar Category Channels */}
      <section className="bg-[#EBE8E1] py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
            Structured Archive Channels
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
            Explore by Civic Category
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            Every dossier is indexed by parish, coordinates, documentation date, and build phase
            where applicable.
          </p>

          <div className="mt-10 divide-y divide-stone-300/80 border-t border-stone-300/80">
            {CATEGORIES.map((category) => {
              const count = getEntriesByCategory(category.id).length;

              return (
                <article key={category.id} className="py-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-[#1C1B1A]">
                      <Link
                        to={category.route}
                        className="decoration-[#C87332] underline-offset-4 transition hover:underline"
                      >
                        {category.title}
                      </Link>
                    </h3>
                    <span className="text-xs text-[#57534E]">{count} records</span>
                  </div>

                  <p className="mt-1.5 text-xs uppercase tracking-[0.12em] text-[#57534E]">
                    {category.tagline}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#57534E]">
                    {category.description}
                  </p>

                  <div className="mt-4">
                    <Link
                      to={category.route}
                      className="text-sm font-medium text-[#C87332] underline decoration-[#C87332]/50 underline-offset-4 transition hover:decoration-[#C87332]"
                    >
                      Open Channel →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Regional Dossiers */}
      <section className="bg-[#F5F3EF] py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
            Featured Field Dispatches
          </p>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
              Highlighted Regional Documentation
            </h2>
            <Link
              to="/landmarks"
              className="text-sm font-medium text-[#C87332] underline decoration-[#C87332]/50 underline-offset-4 transition hover:decoration-[#C87332]"
            >
              View All Landmarks →
            </Link>
          </div>
        </div>

        <div className="mt-12 space-y-20 sm:space-y-24">
          {featuredEntries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      {/* Active Commercial Development Ledger */}
      <section className="bg-[#EBE8E1] py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
            Corridor Infrastructure Watch
          </p>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
              Commercial Construction &amp; Development
            </h2>
            <Link
              to="/commercial-development"
              className="text-sm font-medium text-[#C87332] underline decoration-[#C87332]/50 underline-offset-4 transition hover:decoration-[#C87332]"
            >
              All {getEntriesByCategory('commercial-development').length} Tracked Sites →
            </Link>
          </div>

          <div className="mt-10 divide-y divide-stone-300/80 border-t border-stone-300/80">
            {commercialEntries.map((project) => (
              <article key={project.id} className="py-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#57534E]">
                  <span>{project.corridor}</span>
                  <span>{project.phase}</span>
                </div>

                <h3 className="font-heading mt-2 text-xl font-bold tracking-tight text-[#1C1B1A] sm:text-2xl">
                  <Link
                    to={`/${project.category}/${project.slug}`}
                    className="decoration-[#C87332] underline-offset-4 transition hover:underline"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{project.subtitle}</p>

                <div className="mt-5">
                  <div className="mb-2 flex items-baseline justify-between text-xs text-[#57534E]">
                    <span>
                      Completion Progress ·{' '}
                      <span className="font-medium text-[#1C1B1A]">
                        {project.progressPercent}%
                      </span>
                    </span>
                    <span>Est. Delivery: {project.estimatedCompletion}</span>
                  </div>
                  <div className="h-[3px] w-full bg-stone-300">
                    <div
                      className="h-full bg-[#1C1B1A]"
                      style={{ width: `${project.progressPercent ?? 0}%` }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
