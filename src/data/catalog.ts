import type { ArchiveEntry, CategoryId, CategoryMeta } from '../types/archive';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'landmarks',
    title: 'Local Landmarks',
    shortTitle: 'Landmarks',
    route: '/landmarks',
    tagline: 'Civic Architecture, Bridges & Historic Monuments',
    description:
      'Visual and architectural records documenting local landmarks and civic structures across Acadiana.',
    accentHex: '#0052CC',
  },
  {
    id: 'cultural-destinations',
    title: 'Cultural Destinations',
    shortTitle: 'Cultural',
    route: '/cultural-destinations',
    tagline: 'Heritage Sites, Arts Venues & Community Spaces',
    description:
      'Documentation of regional cultural destinations, heritage venues, and public gathering spaces.',
    accentHex: '#0052CC',
  },
  {
    id: 'commercial-development',
    title: 'Commercial Construction & Development',
    shortTitle: 'Commercial Progress',
    route: '/commercial-development',
    tagline: 'Corridor Infrastructure & Development Progress',
    description:
      'Chronological visual progress logs tracking commercial construction and regional development.',
    accentHex: '#D97706',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = {
  landmarks: CATEGORIES[0],
  'cultural-destinations': CATEGORIES[1],
  'commercial-development': CATEGORIES[2],
};

/**
 * Verified regional documentation records.
 * Populate with real, verified entries as field documentation is published.
 */
export const ARCHIVE_ENTRIES: ArchiveEntry[] = [];

export function getEntriesByCategory(category: CategoryId): ArchiveEntry[] {
  return ARCHIVE_ENTRIES.filter((entry) => entry.category === category);
}

export function getEntryBySlug(
  category: string | undefined,
  slug: string | undefined,
): ArchiveEntry | undefined {
  if (!category || !slug) return undefined;
  return ARCHIVE_ENTRIES.find(
    (entry) => entry.category === category && entry.slug === slug,
  );
}
