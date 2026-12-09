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

      <section className="bg-[#F5F3EF] py-14 sm:py-20">
        {/* Editorial Filter Controls */}
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <label className="block">
            <span className="sr-only">Search {meta.title}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${meta.title.toLowerCase()} by name, city, or tag...`}
              className="w-full border-b border-stone-400 bg-transparent py-2.5 text-sm text-[#1C1B1A] placeholder:text-[#57534E]/75 focus:border-[#C87332] focus:outline-none"
            />
          </label>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {parishes.map((parish) => (
              <button
                key={parish}
                type="button"
                onClick={() => setSelectedParish(parish)}
                className={`transition ${
                  selectedParish === parish
                    ? 'border-b-2 border-[#C87332] pb-0.5 font-medium text-[#1C1B1A]'
                    : 'text-[#57534E] hover:text-[#1C1B1A]'
                }`}
              >
                {parish}
              </button>
            ))}
          </div>

          {categoryId === 'commercial-development' && (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-300/70 pt-4 text-xs">
              <span className="uppercase tracking-[0.12em] text-[#57534E]">Build Phase:</span>
              {PHASES.map((phase) => (
                <button
                  key={phase}
                  type="button"
                  onClick={() => setSelectedPhase(phase)}
                  className={`transition ${
                    selectedPhase === phase
                      ? 'border-b-2 border-[#C87332] pb-0.5 font-medium text-[#1C1B1A]'
                      : 'text-[#57534E] hover:text-[#1C1B1A]'
                  }`}
                >
                  {phase}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Single-Column Scrollytelling Entries */}
        {filteredEntries.length > 0 ? (
          <div className="mt-16 space-y-20 sm:space-y-24">
            {filteredEntries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl px-5 py-16 sm:px-6">
            <p className="font-heading text-xl font-bold text-[#1C1B1A]">
              No matching documentation records
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Try clearing your search query or switching parish and phase filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedParish('All');
                setSelectedPhase('All');
              }}
              className="mt-5 text-sm font-medium text-[#C87332] underline decoration-[#C87332]/60 underline-offset-4 transition hover:decoration-[#C87332]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
