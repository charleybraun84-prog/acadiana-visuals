import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CategoryHeader } from '../components/CategoryHeader';
import { EntryCard } from '../components/EntryCard';
import { CATEGORY_MAP, getEntriesByCategory } from '../data/catalog';
import type { CategoryId, ConstructionPhase } from '../types/archive';

interface CategoryPageProps {
  categoryId: CategoryId;
}

const PHASES: Array<'All' | ConstructionPhase> = [
  'All',
  'Site Prep',
  'Vertical Construction',
  'Finishing',
  'Completed',
];

export function CategoryPage({ categoryId }: CategoryPageProps) {
  const meta = CATEGORY_MAP[categoryId];
  const entries = useMemo(() => getEntriesByCategory(categoryId), [categoryId]);

  const [query, setQuery] = useState('');
  const [selectedParish, setSelectedParish] = useState('All');
  const [selectedPhase, setSelectedPhase] = useState<'All' | ConstructionPhase>('All');

  const parishes = useMemo(() => {
    const unique = Array.from(new Set(entries.map((e) => e.parish)));
    return ['All', ...unique];
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (selectedParish !== 'All' && entry.parish !== selectedParish) return false;
      if (
        categoryId === 'commercial-development' &&
        selectedPhase !== 'All' &&
        entry.phase !== selectedPhase
      ) {
        return false;
      }
      if (!normalized) return true;
      return (
        entry.title.toLowerCase().includes(normalized) ||
        entry.subtitle.toLowerCase().includes(normalized) ||
        entry.municipality.toLowerCase().includes(normalized) ||
        entry.tags.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [entries, query, selectedParish, selectedPhase, categoryId]);

  return (
    <div>
      <CategoryHeader meta={meta} totalCount={entries.length} />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filter Controls */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[#0F171A]/10 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <label className="relative flex-1">
              <span className="sr-only">Search {meta.title}</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Filter ${meta.title.toLowerCase()} by name, city, or tag...`}
                className="w-full rounded-xl border border-slate-200 bg-[#F6F4EF]/60 py-2.5 pl-10 pr-4 text-sm text-[#0F171A] placeholder:text-slate-400 focus:border-[#C88A2B] focus:bg-white focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2">
              {parishes.map((parish) => (
                <button
                  key={parish}
                  type="button"
                  onClick={() => setSelectedParish(parish)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    selectedParish === parish
                      ? 'bg-[#0F171A] text-[#F6F4EF]'
                      : 'bg-[#F6F4EF] text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  {parish}
                </button>
              ))}
            </div>
          </div>

          {categoryId === 'commercial-development' && (
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <span className="font-mono mr-1 text-[11px] uppercase tracking-wider text-slate-500">
                Build Phase:
              </span>
              {PHASES.map((phase) => (
                <button
                  key={phase}
                  type="button"
                  onClick={() => setSelectedPhase(phase)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    selectedPhase === phase
                      ? 'bg-[#C88A2B] text-[#0F171A]'
                      : 'bg-[#F6F4EF] text-slate-600 hover:bg-slate-200/80'
                  }`}
                >
                  {phase}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Entries Grid */}
        {filteredEntries.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEntries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-12 text-center">
            <p className="text-base font-semibold text-[#0F171A]">
              No matching documentation records
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search query or switching parish/phase filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedParish('All');
                setSelectedPhase('All');
              }}
              className="mt-4 rounded-xl bg-[#0F171A] px-4 py-2 text-xs font-semibold text-[#F6F4EF]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
