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
export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'cd-lake-martin',
    slug: 'lake-martin',
    category: 'cultural-destinations',
    title: 'Lake Martin (Cypress Island Preserve)',
    subtitle:
      'Cypress-tupelo swamp, public wildlife refuge, and colonial waterbird rookery near Breaux Bridge',
    parish: 'St. Martin Parish',
    municipality: 'Breaux Bridge',
    coordinates: '30.20° N, 91.90° W',
    documentedDate: '2026-12-09',
    featured: true,
    motif: 'gardens',
    heroImage: '/media/lake-martin/hero.jpg',
    heroImageAlt: 'Lake Martin cypress-tupelo swamp in Breaux Bridge, Louisiana',
    summary:
      'Located in St. Martin Parish between Breaux Bridge and Lafayette, Lake Martin spans roughly 765 to 800 acres within The Nature Conservancy’s 9,500-to-10,000-acre Cypress Island Preserve—one of the largest remaining contiguous tracts of bottomland hardwood forest and cypress-tupelo swamp in the Teche-Vermilion watershed.',
    fieldNotes: [
      'Historically known as Lake la Pointe, the basin was impounded with a ring levee and water-control structures in the early 1950s, creating approximately 200 acres of open water surrounded by permanently flooded cypress-tupelo swamp.',
      'Designated an Important Bird Area by the National Audubon Society, Lake Martin hosts a major spring and summer colonial nesting rookery for Roseate Spoonbills, Great and Snowy Egrets, herons, White Ibis, and Anhingas.',
      'The preserve supports a dense population of American alligators and offers public access for kayaking, canoeing, wildlife photography, fishing, and walking along the visitor center boardwalk and levee trails.',
    ],
    tags: ['Breaux Bridge', 'Cypress Island Preserve', 'Wildlife Rookery'],
  },
];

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
