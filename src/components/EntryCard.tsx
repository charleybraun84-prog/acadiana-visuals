import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_MAP } from '../data/catalog';
import type { ArchiveEntry } from '../types/archive';
import { VisualCover } from './VisualCover';

interface EntryCardProps {
  entry: ArchiveEntry;
}

const PHASE_BADGE: Record<string, string> = {
  'Site Prep': 'bg-amber-100 text-amber-900 border-amber-200',
  'Vertical Construction': 'bg-sky-100 text-sky-900 border-sky-200',
  Finishing: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  Completed: 'bg-[#2E5A4C]/15 text-[#2E5A4C] border-[#2E5A4C]/25',
};

export function EntryCard({ entry }: EntryCardProps) {
  const category = CATEGORY_MAP[entry.category];
  const detailPath = `/${entry.category}/${entry.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#0F171A]/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#C88A2B]/50 hover:shadow-md">
      <Link to={detailPath} className="relative block aspect-[16/9] overflow-hidden">
        <VisualCover
          motif={entry.motif}
          category={entry.category}
          title={entry.title}
          className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#0F171A]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#F6F4EF] backdrop-blur-sm">
            {category.shortTitle}
          </span>
          {entry.phase && (
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                PHASE_BADGE[entry.phase] ?? 'bg-slate-100 text-slate-800 border-slate-200'
              }`}
            >
              {entry.phase}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#C88A2B]" />
            {entry.municipality} · {entry.parish}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
            <Calendar className="h-3 w-3" />
            {entry.documentedDate}
          </span>
        </div>

        <h3 className="text-lg font-semibold leading-snug text-[#0F171A] transition group-hover:text-[#9c6919]">
          <Link to={detailPath}>{entry.title}</Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {entry.subtitle}
        </p>

        {typeof entry.progressPercent === 'number' && (
          <div className="mt-4 rounded-xl bg-[#F6F4EF] p-3">
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#0F171A]">
              <span>Build Progress</span>
              <span className="font-mono font-semibold text-[#9c6919]">
                {entry.progressPercent}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#0F171A]/10">
              <div
                className="h-full rounded-full bg-[#C88A2B] transition-all"
                style={{ width: `${entry.progressPercent}%` }}
              />
            </div>
            {entry.estimatedCompletion && (
              <p className="mt-1.5 text-[11px] text-slate-500">
                Target: <span className="font-medium text-slate-700">{entry.estimatedCompletion}</span>
              </p>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#F6F4EF] px-2 py-0.5 font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            to={detailPath}
            className="inline-flex items-center gap-1 font-semibold text-[#0F171A] transition group-hover:text-[#C88A2B]"
          >
            Dossier
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
