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
    <article className="group flex flex-col">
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

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs text-[#475569]">
          <span className="font-medium text-[#0052CC]">{category.shortTitle}</span> ·{' '}
          {entry.municipality}, {entry.parish} · {entry.documentedDate}
        </p>

        <h3 className="mt-1.5 text-xl font-bold leading-snug text-[#0B1320] group-hover:text-[#0052CC]">
          <Link to={detailPath}>{entry.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569]">
          {entry.subtitle}
        </p>

        {typeof entry.progressPercent === 'number' && (
          <div className="mt-4 border-t border-slate-200 pt-3">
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
            <div className="h-1.5 w-full overflow-hidden bg-slate-200">
              <div
                className={`h-full ${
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

        <div className="mt-auto pt-4">
          <Link
            to={detailPath}
            className="text-sm font-medium text-[#0052CC] hover:underline"
          >
            Read story →
          </Link>
        </div>
      </div>
    </article>
  );
}
