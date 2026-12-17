import { Link } from 'react-router-dom';
import type { CategoryId, CategoryMeta } from '../types/archive';

interface CategoryHeaderProps {
  meta: CategoryMeta;
  totalCount: number;
}

const SECTION_STYLE: Record<
  CategoryId,
  { surface: string; pill: string; link: string }
> = {
  landmarks: {
    surface: 'bg-[#F0FDFA] border-b border-[#0F766E]/15',
    pill: 'bg-[#0F766E] text-white',
    link: 'text-[#0F766E]',
  },
  'cultural-destinations': {
    surface: 'bg-[#EFF6FF] border-b border-[#1D4ED8]/15',
    pill: 'bg-[#1D4ED8] text-white',
    link: 'text-[#1D4ED8]',
  },
  'commercial-development': {
    surface: 'bg-[#FFFBEB] border-b border-[#D97706]/20',
    pill: 'bg-[#D97706] text-white',
    link: 'text-[#B45309]',
  },
};

export function CategoryHeader({ meta, totalCount }: CategoryHeaderProps) {
  const style = SECTION_STYLE[meta.id];

  return (
    <section className={style.surface}>
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <Link to="/" className={`text-xs font-semibold hover:underline ${style.link}`}>
          ← Back to Magazine Home
        </Link>

        <div className="mt-5 max-w-2xl">
          <span
            className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${style.pill}`}
          >
            {meta.shortTitle}
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            {meta.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{meta.description}</p>
          {totalCount > 0 && (
            <p className="mt-4 font-mono text-xs font-medium text-slate-500">
              {totalCount} {totalCount === 1 ? 'published story' : 'published stories'}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
