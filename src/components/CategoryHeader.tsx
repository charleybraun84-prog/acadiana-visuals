import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CategoryMeta } from '../types/archive';

interface CategoryHeaderProps {
  meta: CategoryMeta;
  totalCount: number;
}

export function CategoryHeader({ meta, totalCount }: CategoryHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-[#F1F5F9]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0052CC] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-5 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-[#0B1320] sm:text-4xl">
            {meta.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {meta.description}
          </p>
          <p className="mt-4 font-mono text-xs text-[#475569]">
            {totalCount} {totalCount === 1 ? 'published story' : 'published stories'}
          </p>
        </div>
      </div>
    </section>
  );
}
