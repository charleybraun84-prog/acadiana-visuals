import type { ArchiveEntry, CategoryId, CategoryMeta } from '../types/archive';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'landmarks',
    title: 'Local Landmarks',
    shortTitle: 'Landmarks',
    route: '/landmarks',
    tagline: 'Historic buildings, bridges, and recognizable spots across Acadiana.',
    description:
      'A closer look at the historic buildings, bridges, and recognizable spots that give Lafayette and the surrounding Acadiana area its character.',
    accentHex: '#0052CC',
  },
  {
    id: 'cultural-destinations',
    title: 'Cultural Destinations',
    shortTitle: 'Cultural',
    route: '/cultural-destinations',
    tagline: 'Swamps, parks, music venues, and community spaces across South Louisiana.',
    description:
      'Visual stories from the swamps, parks, music venues, and community spaces that capture the soul of South Louisiana.',
    accentHex: '#0052CC',
  },
  {
    id: 'commercial-development',
    title: 'Commercial Construction & Development',
    shortTitle: 'Commercial Progress',
    route: '/commercial-development',
    tagline: 'Ground and aerial photo updates following active commercial builds.',
    description:
      'Ground and aerial photo updates following new builds, growing corridors, and commercial projects taking shape across the area.',
    accentHex: '#D97706',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = {
  landmarks: CATEGORIES[0],
  'cultural-destinations': CATEGORIES[1],
  'commercial-development': CATEGORIES[2],
};

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'cd-lake-martin',
    slug: 'lake-martin',
    category: 'cultural-destinations',
    title: 'Lake Martin (Cypress Island Preserve)',
    subtitle: 'Cypress-lined waters, wildlife, and quiet swamp views just outside Breaux Bridge.',
    parish: 'St. Martin Parish',
    municipality: 'Breaux Bridge',
    coordinates: '30.20° N, 91.90° W',
    documentedDate: '2026-12-09',
    featured: true,
    motif: 'gardens',
    heroImage: '/media/lake-martin/hero.jpg',
    heroImageAlt: 'Lake Martin cypress swamp near Breaux Bridge, Louisiana',
    gallery: [
      {
        src: '/media/lake-martin/gallery-01.jpg',
        alt: 'Lake Martin cypress trees and water near Breaux Bridge, Louisiana',
        caption: 'Perspective 01: Lake Martin, Breaux Bridge',
      },
    ],
    summary:
      'Tucked between Breaux Bridge and Lafayette in St. Martin Parish, Lake Martin is one of the best places in Acadiana to slow down and take in classic South Louisiana swamp scenery. The lake covers roughly 765 to 800 acres inside The Nature Conservancy’s Cypress Island Preserve, which protects nearly 10,000 acres of woods and cypress-tupelo wetlands.',
    fieldNotes: [
      'Originally known as Lake la Pointe, the lake was ringed with a levee in the early 1950s to hold steady water year-round, leaving about 200 acres of open water surrounded by towering, moss-draped cypress trees.',
      'Every spring and summer, the rookery comes alive with thousands of nesting birds, including Roseate Spoonbills, Great and Snowy Egrets, herons, White Ibis, and Anhingas.',
      'It is a favorite local spot for kayaking, fishing, walking the levee and boardwalk trails, and spotting American alligators right from the water’s edge.',
    ],
    tags: ['Breaux Bridge', 'Cypress Island Preserve', 'Wildlife & Nature'],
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
