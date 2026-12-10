export type CategoryId =
  | 'landmarks'
  | 'cultural-destinations'
  | 'commercial-development';

export type ConstructionPhase =
  | 'Site Prep'
  | 'Vertical Construction'
  | 'Finishing'
  | 'Completed';

export interface ProgressMilestone {
  date: string;
  label: string;
  status: 'completed' | 'active' | 'upcoming';
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  shortTitle: string;
  route: string;
  tagline: string;
  description: string;
  accentHex: string;
}

export type CoverMotif =
  | 'cathedral'
  | 'bridge'
  | 'courthouse'
  | 'tower'
  | 'church'
  | 'folklife'
  | 'arts'
  | 'plaza'
  | 'theater'
  | 'gardens'
  | 'airport'
  | 'oilcenter'
  | 'pavilion'
  | 'medical'
  | 'corridor';

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ArchiveEntry {
  id: string;
  slug: string;
  category: CategoryId;
  title: string;
  subtitle: string;
  parish: string;
  municipality: string;
  coordinates: string;
  documentedDate: string;
  summary: string;
  fieldNotes: string[];
  tags: string[];
  featured?: boolean;
  motif: CoverMotif;
  heroImage?: string;
  heroImageAlt?: string;
  gallery?: GalleryImage[];
  yearEstablished?: string;
  // Commercial construction & development progress fields
  corridor?: string;
  phase?: ConstructionPhase;
  progressPercent?: number;
  estimatedCompletion?: string;
  milestones?: ProgressMilestone[];
}
