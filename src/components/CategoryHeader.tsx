import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CategoryMeta } from '../types/archive';

interface CategoryHeaderProps {
  meta: CategoryMeta;
  totalCount: number;
}

export function CategoryHeader({ meta, totalCount }: CategoryHeaderProps) {
  return (
    <section className="border-b border-[#0B1320]/10 bg-[#0B1320] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#60A5FA] transition hover:text-[#93C5FD]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Archive Overview
        </Link>

        <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA]">
              {meta.tagline}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {meta.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {meta.description}
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-4 self-start rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 md:self-auto">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Documented Records
              </p>
              <p
                className={`text-2xl font-bold ${
                  meta.id === 'commercial-development' ? 'text-[#F59E0B]' : 'text-[#60A5FA]'
                }`}
              >
                {totalCount}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
