import { Link, useParams } from 'react-router-dom';
import { EntryCard } from '../components/EntryCard';
import { VisualCover } from '../components/VisualCover';
import { CATEGORY_MAP, getEntriesByCategory, getEntryBySlug } from '../data/catalog';
import { NotFoundPage } from './NotFoundPage';

export function EntryDetailPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const entry = getEntryBySlug(category, slug);

  if (!entry) {
    return <NotFoundPage />;
  }

  const categoryMeta = CATEGORY_MAP[entry.category];
  const related = getEntriesByCategory(entry.category)
    .filter((item) => item.id !== entry.id)
    .slice(0, 3);

  return (
    <div>
      {/* Title & Metadata Band */}
      <section className="bg-[#F5F3EF] pb-10 pt-12 sm:pb-12 sm:pt-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <Link
            to={categoryMeta.route}
            className="text-sm font-medium text-[#C87332] underline decoration-[#C87332]/50 underline-offset-4 transition hover:decoration-[#C87332]"
          >
            ← Back to {categoryMeta.title}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.14em] text-[#57534E]">
            <span>{categoryMeta.title}</span>
            {entry.yearEstablished && <span>· Est. {entry.yearEstablished}</span>}
            {entry.phase && <span>· {entry.phase}</span>}
          </div>

          <h1 className="font-heading mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-[#1C1B1A] sm:text-5xl">
            {entry.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#57534E] sm:text-lg">
            {entry.subtitle}
          </p>

          <dl className="mt-8 grid gap-4 border-y border-stone-300/80 py-5 text-xs sm:grid-cols-3">
            <div>
              <dt className="uppercase tracking-[0.1em] text-[#57534E]">Location</dt>
              <dd className="mt-1 text-sm font-medium text-[#1C1B1A]">
                {entry.municipality}, {entry.parish}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.1em] text-[#57534E]">Coordinates</dt>
              <dd className="mt-1 text-sm font-medium text-[#1C1B1A]">{entry.coordinates}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.1em] text-[#57534E]">Last Logged</dt>
              <dd className="mt-1 text-sm font-medium text-[#1C1B1A]">{entry.documentedDate}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Breakout Photography / Visual Frame */}
      <section className="bg-[#F5F3EF] pb-10 sm:pb-14">
        <figure className="mx-auto w-full sm:max-w-4xl sm:px-6">
          <VisualCover
            motif={entry.motif}
            category={entry.category}
            title={entry.title}
            className="aspect-[16/9] w-full sm:rounded-sm"
          />
          <figcaption className="mt-3 px-5 text-xs leading-relaxed text-[#57534E] sm:px-0 sm:text-sm">
            Archival elevation plate — {entry.title} ({entry.municipality}, {entry.parish}).
          </figcaption>
        </figure>
      </section>

      {/* Dossier Essay & Field Notes */}
      <section className="bg-[#F5F3EF] pb-16 sm:pb-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#1C1B1A]">
            Civic Dossier Summary
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#1C1B1A]">{entry.summary}</p>

          <h3 className="font-heading mt-10 text-xl font-bold tracking-tight text-[#1C1B1A]">
            Field Observation Notes
          </h3>
          <div className="mt-4 space-y-4">
            {entry.fieldNotes.map((note) => (
              <p
                key={note}
                className="border-l border-stone-300 pl-4 text-base leading-relaxed text-[#57534E]"
              >
                {note}
              </p>
            ))}
          </div>

          <div className="mt-10 border-t border-stone-300/80 pt-6 text-xs text-[#57534E]">
            <p>
              <span className="uppercase tracking-[0.1em]">Index Tags:</span>{' '}
              <span className="text-[#1C1B1A]">{entry.tags.join(' · ')}</span>
            </p>
            {entry.corridor && (
              <p className="mt-2">
                <span className="uppercase tracking-[0.1em]">Development Corridor:</span>{' '}
                <span className="text-[#1C1B1A]">{entry.corridor}</span>
              </p>
            )}
            {entry.estimatedCompletion && (
              <p className="mt-2">
                <span className="uppercase tracking-[0.1em]">Target Delivery:</span>{' '}
                <span className="text-[#1C1B1A]">{entry.estimatedCompletion}</span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Construction Timeline & Milestone Log */}
      {entry.milestones && entry.milestones.length > 0 && (
        <section className="bg-[#EBE8E1] py-16 sm:py-24">
          <div className="mx-auto max-w-2xl px-5 sm:px-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
              Construction Timeline
            </p>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#1C1B1A] sm:text-3xl">
                Milestone &amp; Phase Log
              </h2>
              {typeof entry.progressPercent === 'number' && (
                <span className="text-sm font-medium text-[#1C1B1A]">
                  {entry.progressPercent}% Complete
                </span>
              )}
            </div>

            {typeof entry.progressPercent === 'number' && (
              <div className="mt-5 h-[3px] w-full bg-stone-300">
                <div
                  className="h-full bg-[#1C1B1A]"
                  style={{ width: `${entry.progressPercent}%` }}
                />
              </div>
            )}

            <ol className="mt-8 divide-y divide-stone-300/80 border-t border-stone-300/80">
              {entry.milestones.map((milestone) => (
                <li key={`${milestone.date}-${milestone.label}`} className="py-5">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#57534E]">
                    {milestone.date} · {milestone.status}
                  </p>
                  <p className="mt-1.5 text-base leading-relaxed text-[#1C1B1A]">
                    {milestone.label}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Related Records */}
      {related.length > 0 && (
        <section
          className={`${
            entry.milestones && entry.milestones.length > 0 ? 'bg-[#F5F3EF]' : 'bg-[#EBE8E1]'
          } py-16 sm:py-24`}
        >
          <div className="mx-auto max-w-2xl px-5 sm:px-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
              Continue Reading
            </p>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-[#1C1B1A] sm:text-3xl">
              More in {categoryMeta.title}
            </h2>
          </div>

          <div className="mt-12 space-y-20 sm:space-y-24">
            {related.map((item) => (
              <EntryCard key={item.id} entry={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
