import { Link } from 'react-router-dom';
import { CATEGORY_MAP } from '../data/catalog';
import type { ArchiveEntry } from '../types/archive';
import { VisualCover } from './VisualCover';

interface EntryCardProps {
  entry: ArchiveEntry;
}

export function EntryCard({ entry }: EntryCardProps) {
  const category = CATEGORY_MAP[entry.category];
  const detailPath = `/${entry.category}/${entry.slug}`;

  return (
    <article>
      <figure className="mx-auto w-full sm:max-w-4xl sm:px-6">
        <Link to={detailPath} className="block overflow-hidden sm:rounded-sm">
          <VisualCover
            motif={entry.motif}
            category={entry.category}
            title={entry.title}
            className="aspect-[16/9] w-full"
          />
        </Link>
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 text-xs leading-relaxed text-[#57534E] sm:px-0">
          <span>
            {category.shortTitle} — {entry.municipality}, {entry.parish}
            {entry.phase ? ` · ${entry.phase}` : ''}
          </span>
          <span>Logged {entry.documentedDate}</span>
        </figcaption>
      </figure>

      <div className="mx-auto mt-5 max-w-2xl px-5 sm:px-6">
        <h3 className="font-heading text-2xl font-bold tracking-tight text-[#1C1B1A] sm:text-3xl">
          <Link
            to={detailPath}
            className="decoration-[#C87332] underline-offset-4 transition hover:underline"
          >
            {entry.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-base leading-relaxed text-[#57534E]">{entry.subtitle}</p>

        {typeof entry.progressPercent === 'number' && (
          <div className="mt-5">
            <div className="mb-2 flex items-baseline justify-between text-xs text-[#57534E]">
              <span>
                Build Progress ·{' '}
                <span className="font-medium text-[#1C1B1A]">{entry.progressPercent}%</span>
              </span>
              {entry.estimatedCompletion && <span>Target: {entry.estimatedCompletion}</span>}
            </div>
            <div className="h-[3px] w-full bg-stone-300">
              <div
                className="h-full bg-[#1C1B1A]"
                style={{ width: `${entry.progressPercent}%` }}
              />
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#57534E]">{entry.tags.join(' · ')}</p>
          <Link
            to={detailPath}
            className="text-sm font-medium text-[#C87332] underline decoration-[#C87332]/50 underline-offset-4 transition hover:decoration-[#C87332]"
          >
            Read Dossier →
          </Link>
        </div>
      </div>
    </article>
  );
}
