import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Tag,
} from 'lucide-react';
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
      <section className="bg-[#0F171A] text-[#F6F4EF]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to={categoryMeta.route}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C88A2B] hover:text-[#e3ac54]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {categoryMeta.title}
          </Link>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#C88A2B]/20 px-3 py-1 text-xs font-semibold text-[#e6b35c]">
                  {categoryMeta.title}
                </span>
                {entry.yearEstablished && (
                  <span className="font-mono rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300">
                    Est. {entry.yearEstablished}
                  </span>
                )}
                {entry.phase && (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                    {entry.phase}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                {entry.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {entry.subtitle}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-[#C88A2B]" />
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {entry.municipality}, {entry.parish}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Compass className="h-3.5 w-3.5 text-[#C88A2B]" />
                    Coordinates
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold">{entry.coordinates}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-[#C88A2B]" />
                    Last Logged
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold">{entry.documentedDate}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <VisualCover
                motif={entry.motif}
                category={entry.category}
                title={entry.title}
                className="aspect-[16/10] w-full rounded-2xl border border-white/15 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-[#0F171A]/10 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold text-[#0F171A]">Civic Dossier Summary</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">{entry.summary}</p>

              <h3 className="mt-8 text-lg font-bold text-[#0F171A]">Field Observation Notes</h3>
              <ul className="mt-3 space-y-3">
                {entry.fieldNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 rounded-xl bg-[#F6F4EF] p-4 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C88A2B]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {entry.milestones && entry.milestones.length > 0 && (
              <div className="rounded-2xl border border-[#0F171A]/10 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#2E5A4C]">
                      Construction Timeline
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-[#0F171A]">
                      Milestone &amp; Phase Log
                    </h2>
                  </div>
                  {typeof entry.progressPercent === 'number' && (
                    <span className="font-mono rounded-xl bg-[#0F171A] px-4 py-2 text-sm font-bold text-[#C88A2B]">
                      {entry.progressPercent}% Complete
                    </span>
                  )}
                </div>

                {typeof entry.progressPercent === 'number' && (
                  <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#0F171A]/10">
                    <div
                      className="h-full rounded-full bg-[#C88A2B]"
                      style={{ width: `${entry.progressPercent}%` }}
                    />
                  </div>
                )}

                <ol className="mt-6 space-y-4">
                  {entry.milestones.map((milestone) => (
                    <li
                      key={`${milestone.date}-${milestone.label}`}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-[#F6F4EF]/70 p-4"
                    >
                      {milestone.status === 'completed' ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2E5A4C]" />
                      ) : milestone.status === 'active' ? (
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A2B]" />
                      ) : (
                        <span className="mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-slate-300" />
                      )}
                      <div>
                        <p className="font-mono text-xs font-semibold text-slate-500">
                          {milestone.date} · {milestone.status.toUpperCase()}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[#0F171A]">
                          {milestone.label}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#0F171A]/10 bg-white p-6 shadow-xs">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0F171A]">
                <Tag className="h-4 w-4 text-[#C88A2B]" />
                Index Tags
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[#F6F4EF] px-3 py-1.5 text-xs font-semibold text-[#0F171A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {entry.corridor && (
                <div className="mt-6 border-t border-slate-100 pt-4 text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Development Corridor
                  </p>
                  <p className="mt-1 font-semibold text-[#0F171A]">{entry.corridor}</p>
                </div>
              )}

              {entry.estimatedCompletion && (
                <div className="mt-4 border-t border-slate-100 pt-4 text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Target Delivery
                  </p>
                  <p className="mt-1 font-semibold text-[#0F171A]">
                    {entry.estimatedCompletion}
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-14 border-t border-[#0F171A]/10 pt-10">
            <h2 className="text-2xl font-bold text-[#0F171A]">
              More in {categoryMeta.title}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <EntryCard key={item.id} entry={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
