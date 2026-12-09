import { Link } from 'react-router-dom';
import type { CategoryMeta } from '../types/archive';

interface CategoryHeaderProps {
  meta: CategoryMeta;
  totalCount: number;
}

export function CategoryHeader({ meta, totalCount }: CategoryHeaderProps) {
  return (
    <section className="bg-[#EBE8E1] py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 sm:px-6">
        <Link
          to="/"
          className="text-sm font-medium text-[#C87332] underline decoration-[#C87332]/50 underline-offset-4 transition hover:decoration-[#C87332]"
        >
          ← Archive Overview
        </Link>

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
          {meta.tagline}
        </p>
        <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-5xl">
          {meta.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#57534E] sm:text-lg">
          {meta.description}
        </p>
        <p className="mt-6 text-xs uppercase tracking-[0.12em] text-[#57534E]">
          {totalCount} documented field records
        </p>
      </div>
    </section>
  );
}
