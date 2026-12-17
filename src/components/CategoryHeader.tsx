import { Link } from 'react-router-dom';
import type { CategoryMeta } from '../types/archive';

interface CategoryHeaderProps {
  meta: CategoryMeta;
  totalCount: number;
}

export function CategoryHeader({ meta, totalCount }: CategoryHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <Link to="/" className="text-xs font-medium text-[#0052CC] hover:underline">
          ← Home
        </Link>

        <div className="mt-4 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-[#0B1320] sm:text-4xl">
            {meta.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">{meta.description}</p>
          {totalCount > 0 && (
            <p className="mt-4 text-xs text-slate-500">
              {totalCount} {totalCount === 1 ? 'story' : 'stories'}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
