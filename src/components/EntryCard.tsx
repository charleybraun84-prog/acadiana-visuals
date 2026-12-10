import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_MAP } from '../data/catalog';
import type { ArchiveEntry } from '../types/archive';
import { ResponsiveR2Image } from './ResponsiveR2Image';
import { VisualCover } from './VisualCover';

interface EntryCardProps {
  entry: ArchiveEntry;
}

export function EntryCard({ entry }: EntryCardProps) {
  const category = CATEGORY_MAP[entry.category];
  const detailPath = `/${entry.category}/${entry.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition hover:border-[#0052CC]">
      <Link to={detailPath} className="block aspect-[16/10] overflow-hidden bg-[#F1F5F9]">
        {entry.heroImage ? (
          <ResponsiveR2Image
            src={entry.heroImage}
            alt={entry.heroImageAlt ?? entry.title}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            widths={[640]}
            defaultWidth={640}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <VisualCover
            motif={entry.motif}
            category={entry.category}
            title={entry.title}
            className="h-full w-full"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
          <span className="font-medium text-[#0052CC]">{category.shortTitle}</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {entry.municipality}, {entry.parish}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
            <Calendar className="h-3 w-3" />
            {entry.documentedDate}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold leading-snug text-[#0B1320] group-hover:text-[#0052CC]">
          <Link to={detailPath}>{entry.title}</Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#475569]">
          {entry.subtitle}
        </p>

        {typeof entry.progressPercent === 'number' && (
          <div className="mt-4 rounded-sm bg-[#F1F5F9] p-3">
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#0B1320]">
              <span>{entry.phase ?? 'Progress'}</span>
              <span
                className={`font-mono font-semibold ${
                  entry.progressPercent === 100 ? 'text-[#0052CC]' : 'text-[#D97706]'
                }`}
              >
                {entry.progressPercent}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full ${
                  entry.progressPercent === 100 ? 'bg-[#0052CC]' : 'bg-[#D97706]'
                }`}
                style={{ width: `${entry.progressPercent}%` }}
              />
            </div>
            {entry.estimatedCompletion && (
              <p className="mt-1.5 text-[11px] text-[#475569]">
                Target: {entry.estimatedCompletion}
              </p>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <span className="text-[#475569]">{entry.tags.slice(0, 2).join(', ')}</span>
          <Link
            to={detailPath}
            className="inline-flex items-center gap-1 font-semibold text-[#0052CC] hover:underline"
          >
            Read story
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
