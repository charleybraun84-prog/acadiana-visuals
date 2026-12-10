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

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {entries.length > 0 && (
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <label className="relative max-w-md flex-1">
                <span className="sr-only">Search {meta.title}</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${meta.title.toLowerCase()} by name or parish...`}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-4 text-sm text-[#0B1320] placeholder:text-slate-400 focus:border-[#0052CC] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-2">
                {parishes.map((parish) => (
                  <button
                    key={parish}
                    type="button"
                    onClick={() => setSelectedParish(parish)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      selectedParish === parish
                        ? 'bg-[#0052CC] text-white'
                        : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0B1320]'
                    }`}
                  >
                    {parish}
                  </button>
                ))}
              </div>
            </div>

            {categoryId === 'commercial-development' && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="mr-1 text-xs font-medium text-[#475569]">Build phase:</span>
                {PHASES.map((phase) => (
                  <button
                    key={phase}
                    type="button"
                    onClick={() => setSelectedPhase(phase)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                      selectedPhase === phase
                        ? 'bg-[#D97706] text-white'
                        : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0B1320]'
                    }`}
                  >
                    {phase}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {entries.length === 0 ? (
          <div className="max-w-xl py-8">
            <p className="text-base font-semibold text-[#0B1320]">
              No stories published in {meta.title} yet.
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Verified photos and local details will appear here as they are added.
            </p>
          </div>
        ) : filteredEntries.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEntries.map((entry) => (
              <EntryCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="max-w-xl py-10">
            <p className="text-base font-semibold text-[#0B1320]">
              No matching stories found.
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              Clear your search or switch parish filters to see all available entries.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedParish('All');
                setSelectedPhase('All');
              }}
              className="mt-4 rounded-lg bg-[#0052CC] px-4 py-2 text-xs font-semibold text-white"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
