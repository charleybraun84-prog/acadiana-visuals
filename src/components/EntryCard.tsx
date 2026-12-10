import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_MAP } from '../data/catalog';
import type { ArchiveEntry } from '../types/archive';
import { ResponsiveR2Image } from './ResponsiveR2Image';
import { VisualCover } from './VisualCover';

interface EntryCardProps {
  entry: ArchiveEntry;
}

const PHASE_BADGE: Record<string, string> = {
  'Site Prep': 'bg-amber-50 text-[#D97706] border-amber-200',
  'Vertical Construction': 'bg-amber-100 text-[#B45309] border-amber-300',
  Finishing: 'bg-blue-50 text-[#0052CC] border-blue-200',
  Completed: 'bg-[#0052CC]/10 text-[#0052CC] border-[#0052CC]/25',
};

export function EntryCard({ entry }: EntryCardProps) {
  const category = CATEGORY_MAP[entry.category];
  const detailPath = `/${entry.category}/${entry.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B1320]/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#0052CC]/50 hover:shadow-md">
      <Link to={detailPath} className="relative block aspect-[16/9] overflow-hidden bg-[#0B1320]">
        {entry.heroImage ? (
          <ResponsiveR2Image
            src={entry.heroImage}
            alt={entry.heroImageAlt ?? entry.title}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            widths={[640]}
            defaultWidth={640}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <VisualCover
            motif={entry.motif}
            category={entry.category}
            title={entry.title}
            className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#0B1320]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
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
        <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#0052CC]" />
            {entry.municipality} · {entry.parish}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
            <Calendar className="h-3 w-3" />
            {entry.documentedDate}
          </span>
        </div>

        <h3 className="text-lg font-semibold leading-snug text-[#0B1320] transition group-hover:text-[#0052CC]">
          <Link to={detailPath}>{entry.title}</Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#475569]">
          {entry.subtitle}
        </p>

        {typeof entry.progressPercent === 'number' && (
          <div className="mt-4 rounded-xl bg-[#F1F5F9] p-3">
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#0B1320]">
              <span>Build Progress</span>
              <span
                className={`font-mono font-semibold ${
                  entry.progressPercent === 100 ? 'text-[#0052CC]' : 'text-[#D97706]'
                }`}
              >
                {entry.progressPercent}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#0B1320]/10">
              <div
                className={`h-full rounded-full transition-all ${
                  entry.progressPercent === 100 ? 'bg-[#0052CC]' : 'bg-[#D97706]'
                }`}
                style={{ width: `${entry.progressPercent}%` }}
              />
            </div>
            {entry.estimatedCompletion && (
              <p className="mt-1.5 text-[11px] text-[#475569]">
                Target: <span className="font-medium text-[#0B1320]">{entry.estimatedCompletion}</span>
              </p>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#F1F5F9] px-2 py-0.5 font-medium text-[#475569]"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            to={detailPath}
            className="inline-flex items-center gap-1 font-semibold text-[#0B1320] transition group-hover:text-[#0052CC]"
          >
            View Story
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
