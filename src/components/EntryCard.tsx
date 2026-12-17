import { Link } from 'react-router-dom';
import { CATEGORY_MAP } from '../data/catalog';
import type { ArchiveEntry, CategoryId } from '../types/archive';
import { ResponsiveR2Image } from './ResponsiveR2Image';
import { VisualCover } from './VisualCover';

interface EntryCardProps {
  entry: ArchiveEntry;
}

const BADGE_CLASS: Record<CategoryId, string> = {
  landmarks: 'bg-[#F0FDFA] text-[#0F766E]',
  'cultural-destinations': 'bg-[#EFF6FF] text-[#1D4ED8]',
  'commercial-development': 'bg-[#FFFBEB] text-[#B45309]',
};

export function EntryCard({ entry }: EntryCardProps) {
  const category = CATEGORY_MAP[entry.category];
  const detailPath = `/${entry.category}/${entry.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <Link to={detailPath} className="block aspect-[16/10] overflow-hidden bg-slate-100">
        {entry.heroImage ? (
          <ResponsiveR2Image
            src={entry.heroImage}
            alt={entry.heroImageAlt ?? entry.title}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            widths={[640]}
            defaultWidth={640}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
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
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${BADGE_CLASS[entry.category]}`}
          >
            {category.shortTitle}
          </span>
          <span className="text-slate-500">
            {entry.municipality}, {entry.parish}
          </span>
        </div>

        <h3 className="font-display mt-3 text-xl font-bold leading-snug text-[#0F172A] group-hover:text-[#1D4ED8]">
          <Link to={detailPath}>{entry.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {entry.subtitle}
        </p>

        {typeof entry.progressPercent === 'number' && (
          <div className="mt-4 rounded-lg bg-[#FFFBEB] p-3">
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#0F172A]">
              <span>{entry.phase ?? 'Progress'}</span>
              <span className="font-mono text-[#B45309]">{entry.progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-amber-200">
              <div
                className="h-full rounded-full bg-[#D97706]"
                style={{ width: `${entry.progressPercent}%` }}
              />
            </div>
            {entry.estimatedCompletion && (
              <p className="mt-1.5 text-[11px] text-slate-600">
                Target: {entry.estimatedCompletion}
              </p>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <span className="font-mono text-slate-400">{entry.documentedDate}</span>
          <Link
            to={detailPath}
            className="font-semibold text-[#1D4ED8] hover:underline"
          >
            Read story →
          </Link>
        </div>
      </div>
    </article>
  );
}
