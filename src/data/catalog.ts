import type { ArchiveEntry, CategoryId, CategoryMeta } from '../types/archive';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'landmarks',
    title: 'Local Landmarks',
    shortTitle: 'Landmarks',
    route: '/landmarks',
    tagline: 'Civic Architecture, Bridges & Historic Monuments',
    description:
      'High-resolution architectural and environmental records preserving iconic structures, steel lift bridges, and century-old civic anchors across South Louisiana.',
    accentHex: '#C88A2B',
  },
  {
    id: 'cultural-destinations',
    title: 'Cultural Destinations',
    shortTitle: 'Cultural',
    route: '/cultural-destinations',
    tagline: 'Heritage Villages, Performance Halls & Ecological Sanctuaries',
    description:
      'Editorial documentation of the spaces where Cajun, Creole, and contemporary Acadiana traditions, music, and ecology intersect.',
    accentHex: '#2E5A4C',
  },
  {
    id: 'commercial-development',
    title: 'Commercial Construction & Development',
    shortTitle: 'Commercial Progress',
    route: '/commercial-development',
    tagline: 'Corridor Infrastructure, Mixed-Use Infill & Civic Buildouts',
    description:
      'Chronological aerial and street-level progress logs tracking major commercial corridors, transit terminals, and public-private developments.',
    accentHex: '#B45309',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = {
  landmarks: CATEGORIES[0],
  'cultural-destinations': CATEGORIES[1],
  'commercial-development': CATEGORIES[2],
};

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  // =========================================================================
  // LOCAL LANDMARKS
  // =========================================================================
  {
    id: 'lm-st-john-cathedral',
    slug: 'cathedral-of-st-john-and-oak',
    category: 'landmarks',
    title: 'Cathedral of St. John the Evangelist & St. John Oak',
    subtitle: '1916 Dutch Romanesque Revival brickwork beneath a 500-year live oak canopy',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2241° N, 92.0226° W',
    documentedDate: '2026-11-18',
    yearEstablished: '1916',
    featured: true,
    motif: 'cathedral',
    summary:
      'Photogrammetric elevation study and canopy perimeter documentation of Lafayette’s foundational religious and civic landmark on St. John Street.',
    fieldNotes: [
      'Morning oblique light from the east accentuates the twin copper-capped bell towers and hand-laid polychrome masonry.',
      'The adjacent St. John Oak—registered with the Live Oak Society—forms a 110-foot protective canopy spanning the cemetery grounds.',
      'Recent brick repointing and drainage upgrades along the west transept are clearly legible in archival baseline plates.',
    ],
    tags: ['Romanesque Revival', 'Historic Canopy', 'Downtown Lafayette'],
  },
  {
    id: 'lm-bayou-teche-bridge',
    slug: 'bayou-teche-vertical-lift-bridge',
    category: 'landmarks',
    title: 'Bayou Teche Vertical-Lift Bridge',
    subtitle: 'Counterweighted steel truss span linking historic Breaux Bridge',
    parish: 'St. Martin Parish',
    municipality: 'Breaux Bridge',
    coordinates: '30.2738° N, 91.8993° W',
    documentedDate: '2026-10-29',
    yearEstablished: '1950',
    motif: 'bridge',
    summary:
      'Structural field dossier capturing the vertical-lift steel truss, counterweight towers, and bayou approaches along LA-31.',
    fieldNotes: [
      'Overhead lift cables and concrete counterweights remain an unmistakable silhouette above the Bayou Teche bend.',
      'Pedestrian walkway sightlines frame both the historic downtown brick storefronts and working cypress banks.',
      'Documented during low-glare overcast conditions to preserve riveted gusset plate detail.',
    ],
    tags: ['Civil Engineering', 'Bayou Teche', 'Steel Truss'],
  },
  {
    id: 'lm-alexandre-mouton-house',
    slug: 'alexandre-mouton-house-museum',
    category: 'landmarks',
    title: 'Alexandre Mouton House (Lafayette Museum)',
    subtitle: 'Antebellum Louisiana raised cottage with twin gallery colonnades',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2219° N, 92.0189° W',
    documentedDate: '2026-11-04',
    yearEstablished: '1800',
    motif: 'courthouse',
    summary:
      'Architectural survey of the early 19th-century residence of Louisiana’s first Democratic governor, featuring octagonal cupola and French doors.',
    fieldNotes: [
      'Double-tiered galleries demonstrate passive Gulf Coast cross-ventilation principles still studied by regional architects.',
      'Original cypress framing and briquette-entre-poteaux infill sections remain visible in curated interior restoration bays.',
    ],
    tags: ['Antebellum', 'Cypress Joinery', 'Civic Museum'],
  },
  {
    id: 'lm-guaranty-bank-tower',
    slug: 'old-guaranty-bank-tower',
    category: 'landmarks',
    title: 'Old Guaranty Bank & Trust Tower',
    subtitle: 'Mid-century modernist skyline anchor along Jefferson Street',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2254° N, 92.0175° W',
    documentedDate: '2026-11-22',
    yearEstablished: '1965',
    motif: 'tower',
    summary:
      'Vertical facade documentation of downtown Lafayette’s postwar commercial boom era, highlighting curtain-wall geometry and plaza setbacks.',
    fieldNotes: [
      'Strong vertical mullions create crisp rhythmic shadow bands during late-afternoon western sun.',
      'Ground-floor travertine arcade connects Jefferson Street pedestrian corridors to adjacent municipal parking.',
    ],
    tags: ['Mid-Century Modern', 'Downtown Core', 'Skyline'],
  },
  {
    id: 'lm-st-martin-de-tours',
    slug: 'st-martin-de-tours-church',
    category: 'landmarks',
    title: 'St. Martin de Tours Catholic Church',
    subtitle: 'Mother church of the Acadians overlooking Evangeline Oak Square',
    parish: 'St. Martin Parish',
    municipality: 'St. Martinville',
    coordinates: '30.1257° N, 91.8291° W',
    documentedDate: '2026-10-14',
    yearEstablished: '1765',
    motif: 'church',
    summary:
      'Historical and spatial record of the 1844 sanctuary structure, baptismal grotto, and surrounding square in St. Martinville.',
    fieldNotes: [
      'The square forms an intact 19th-century civic ensemble linking church steps directly to the Bayou Teche landing.',
      'Interior cast-iron columns and vaulted plaster ceiling were documented under natural clerestory illumination.',
    ],
    tags: ['Acadian Heritage', 'St. Martinville', 'Historic Square'],
  },

  // =========================================================================
  // CULTURAL DESTINATIONS
  // =========================================================================
  {
    id: 'cd-vermilionville',
    slug: 'vermilionville-living-history-village',
    category: 'cultural-destinations',
    title: 'Vermilionville Historic Village & Folklife Park',
    subtitle: '23-acre living museum of 1765–1890 Acadian, Creole, and Native lifeways',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2055° N, 91.9896° W',
    documentedDate: '2026-11-12',
    yearEstablished: '1990',
    featured: true,
    motif: 'folklife',
    summary:
      'Comprehensive grounds documentation covering seven restored period homes, artisan workshops, and Bayou Vermilion boat landings.',
    fieldNotes: [
      'Bousillage wall sections—mud mixed with Spanish moss—showcase vernacular climate adaptation along the Vermilion River.',
      'Weekly acoustic jam sessions in the Performance Center sustain intergenerational Cajun fiddle and accordion repertoire.',
    ],
    tags: ['Living History', 'Bayou Vermilion', 'Bousillage'],
  },
  {
    id: 'cd-acadiana-center-arts',
    slug: 'acadiana-center-for-the-arts',
    category: 'cultural-destinations',
    title: 'Acadiana Center for the Arts (AcA)',
    subtitle: 'Contemporary cultural hub housing the 300-seat James Devin Moncus Theater',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2248° N, 92.0199° W',
    documentedDate: '2026-11-26',
    yearEstablished: '2003',
    motif: 'arts',
    summary:
      'Architectural and street-activation study of the Vermilion Street cultural anchor during gallery openings and Downtown Alive! evenings.',
    fieldNotes: [
      'Cantilevered glass atrium turns evening gallery exhibitions into an illuminated civic beacon along Vermilion Street.',
      'Acoustic isolation inside the main theater supports touring chamber ensembles and regional film premieres alike.',
    ],
    tags: ['Performing Arts', 'Galleries', 'Vermilion Street'],
  },
  {
    id: 'cd-parc-international',
    slug: 'parc-international-civic-plaza',
    category: 'cultural-destinations',
    title: 'Parc International Civic Plaza',
    subtitle: 'Open-air amphitheater anchoring Festival International de Louisiane',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2239° N, 92.0168° W',
    documentedDate: '2026-10-21',
    yearEstablished: '1993',
    motif: 'plaza',
    summary:
      'Urban public-space profile examining pedestrian circulation, stage sightlines, and shade infrastructure at downtown’s premier festival lawn.',
    fieldNotes: [
      'Stepped brick terraces double as informal seating on weekdays and high-capacity festival risers each April.',
      'Surrounding live oak perimeter anchors the plaza’s microclimate during humid summer concerts.',
    ],
    tags: ['Festival Grounds', 'Urban Plaza', 'Public Space'],
  },
  {
    id: 'cd-liberty-theater-eunice',
    slug: 'liberty-theater-cajun-music-hall',
    category: 'cultural-destinations',
    title: 'Liberty Theater & Rendez-Vous des Cajuns',
    subtitle: '1924 Art Deco auditorium preserving live French-language radio broadcasts',
    parish: 'St. Landry Parish',
    municipality: 'Eunice',
    coordinates: '30.4945° N, 92.4176° W',
    documentedDate: '2026-11-08',
    yearEstablished: '1924',
    motif: 'theater',
    summary:
      'Prairie Acadiana cultural dossier highlighting the neon marquee, restored auditorium seating, and Saturday night broadcast stage.',
    fieldNotes: [
      'Renovated acoustic baffles and vintage stage proscenium preserve warm analog clarity for accordion and steel-guitar ensembles.',
      'Co-located Prairie Acadian Cultural Center links live music traditions to rice-prairie agricultural history.',
    ],
    tags: ['Prairie Acadiana', 'Live Broadcast', 'Historic Theater'],
  },
  {
    id: 'cd-avery-island',
    slug: 'avery-island-jungle-gardens',
    category: 'cultural-destinations',
    title: 'Avery Island Jungle Gardens & Bird City',
    subtitle: '170-acre salt-dome botanical sanctuary and snowy egret rookery',
    parish: 'Iberia Parish',
    municipality: 'Avery Island',
    coordinates: '29.9041° N, 91.9065° W',
    documentedDate: '2026-10-03',
    yearEstablished: '1895',
    motif: 'gardens',
    summary:
      'Ecological and cultural landscape documentation across Bayou Petite Anse, bamboo groves, and elevated rookery boardwalks.',
    fieldNotes: [
      'Elevated salt-dome topography creates rare rolling relief above surrounding coastal marshland.',
      'Nesting platforms at Bird City remain one of the Gulf South’s earliest documented avian conservation triumphs.',
    ],
    tags: ['Ecological Sanctuary', 'Salt Dome', 'Iberia Parish'],
  },

  // =========================================================================
  // COMMERCIAL CONSTRUCTION & DEVELOPMENT PROGRESS
  // =========================================================================
  {
    id: 'cm-lft-terminal-corridor',
    slug: 'lafayette-regional-airport-corridor',
    category: 'commercial-development',
    title: 'Lafayette Regional Airport (LFT) Mobility & Cargo Corridor',
    subtitle: 'Airside apron expansion, Evangeline Thruway frontage & logistics pad prep',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2053° N, 91.9876° W',
    documentedDate: '2026-12-02',
    featured: true,
    motif: 'airport',
    corridor: 'U.S. 90 / Evangeline Thruway',
    phase: 'Vertical Construction',
    progressPercent: 68,
    estimatedCompletion: 'Q3 2027',
    summary:
      'Quarterly aerial and perimeter documentation of commercial aviation support hangars, cargo staging aprons, and multimodal frontage road tie-ins.',
    fieldNotes: [
      'Primary structural steel framing for Hangar Bay 3 is erected; standing-seam roof decking installation is underway.',
      'Sub-base lime stabilization and storm detention basins along the east frontage road passed inspection in November.',
    ],
    tags: ['Aviation Logistics', 'Steel Framing', 'U.S. 90 Corridor'],
    milestones: [
      {
        date: '2026-03-14',
        label: 'Grading, subsurface drainage & apron earthwork completed',
        status: 'completed',
      },
      {
        date: '2026-08-09',
        label: 'Reinforced concrete foundations & utility conduits poured',
        status: 'completed',
      },
      {
        date: '2026-11-28',
        label: 'Primary structural steel & hangar truss erection',
        status: 'active',
      },
      {
        date: '2027-07-15',
        label: 'MEP commissioning, paving tie-in & FAA sign-off',
        status: 'upcoming',
      },
    ],
  },
  {
    id: 'cm-oil-center-infill',
    slug: 'oil-center-mixed-use-infill',
    category: 'commercial-development',
    title: 'Oil Center Mixed-Use Infill & Streetscape',
    subtitle: 'Three-story ground-floor retail, professional suites & permeable streetscape',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.2072° N, 92.0124° W',
    documentedDate: '2026-12-05',
    motif: 'oilcenter',
    corridor: 'Heymann Boulevard / Pinhook',
    phase: 'Finishing',
    progressPercent: 86,
    estimatedCompletion: 'Q1 2027',
    summary:
      'Street-level buildout log tracking brick veneer masonry, storefront glazing, and ADA sidewalk widening inside Lafayette’s historic Oil Center.',
    fieldNotes: [
      'Exterior insulated storefront glazing and cedar soffit canopies are installed along the Coolidge Street elevation.',
      'Bioswale tree wells and pedestrian-scale luminaire poles are placed ahead of final asphalt micro-surfacing.',
    ],
    tags: ['Mixed-Use', 'Oil Center', 'Streetscape'],
    milestones: [
      {
        date: '2026-01-20',
        label: 'Site demolition & underground stormwater vault installation',
        status: 'completed',
      },
      {
        date: '2026-06-11',
        label: 'Three-story structural frame & concrete floor slabs topped out',
        status: 'completed',
      },
      {
        date: '2026-11-30',
        label: 'Storefront glazing, interior drywall & streetscape pavers',
        status: 'active',
      },
      {
        date: '2027-02-20',
        label: 'Certificate of occupancy & tenant buildout handover',
        status: 'upcoming',
      },
    ],
  },
  {
    id: 'cm-moncus-civic-pavilion',
    slug: 'moncus-park-civic-pavilion',
    category: 'commercial-development',
    title: 'Moncus Park Civic Pavilion & Market Promenade',
    subtitle: 'Heavy-timber farmers market canopy, acoustic stage & trailhead hub',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.1947° N, 92.0439° W',
    documentedDate: '2026-11-30',
    motif: 'pavilion',
    corridor: 'Johnston Street Parkland',
    phase: 'Completed',
    progressPercent: 100,
    estimatedCompletion: 'Completed Nov 2026',
    summary:
      'Final completion archive recording glulam timber joinery, rainwater harvesting cisterns, and weekend market activation.',
    fieldNotes: [
      'Exposed Douglas fir glulam trusses span 90 feet without interior columns, maximizing market vendor circulation.',
      'Pervious concrete apron drains directly into the park’s restored coulee retention wetland.',
    ],
    tags: ['Civic Infrastructure', 'Mass Timber', 'Completed'],
    milestones: [
      {
        date: '2025-11-10',
        label: 'Helical pile foundation & utility trenching',
        status: 'completed',
      },
      {
        date: '2026-04-22',
        label: 'Glulam timber erection & standing-seam metal roof',
        status: 'completed',
      },
      {
        date: '2026-09-18',
        label: 'Stage lighting, acoustic baffling & trailhead signage',
        status: 'completed',
      },
      {
        date: '2026-11-15',
        label: 'Public ribbon cutting & Saturday market opening',
        status: 'completed',
      },
    ],
  },
  {
    id: 'cm-ambassador-medical-district',
    slug: 'ambassador-caffery-medical-campus',
    category: 'commercial-development',
    title: 'Ambassador Caffery Medical & Retail Commons',
    subtitle: 'Outpatient surgical center, diagnostic wing & neighborhood retail pad',
    parish: 'Lafayette Parish',
    municipality: 'Lafayette',
    coordinates: '30.1684° N, 92.0542° W',
    documentedDate: '2026-12-01',
    motif: 'medical',
    corridor: 'Ambassador Caffery Pkwy',
    phase: 'Vertical Construction',
    progressPercent: 52,
    estimatedCompletion: 'Q4 2027',
    summary:
      'Bi-monthly construction progress tracking tilt-wall concrete erection, utility loop tie-ins, and signalized intersection upgrades.',
    fieldNotes: [
      'Tilt-up concrete perimeter panels for the 64,000 sq ft outpatient pavilion are 100% craned into position.',
      'Steel bar joists and mechanical penthouse curb framing are advancing from the north wing southward.',
    ],
    tags: ['Healthcare', 'Tilt-Wall', 'South Lafayette'],
    milestones: [
      {
        date: '2026-04-02',
        label: 'Subsurface drainage & regional detention pond excavation',
        status: 'completed',
      },
      {
        date: '2026-08-25',
        label: 'Post-tensioned slab pour & tilt-wall panel casting',
        status: 'completed',
      },
      {
        date: '2026-12-01',
        label: 'Interior steel framing, roofing membrane & MEP rough-in',
        status: 'active',
      },
      {
        date: '2027-10-30',
        label: 'Medical equipment commissioning & turn-lane opening',
        status: 'upcoming',
      },
    ],
  },
  {
    id: 'cm-kaliste-saloom-gateway',
    slug: 'kaliste-saloom-i49-gateway-corridor',
    category: 'commercial-development',
    title: 'Kaliste Saloom & I-49 South Gateway Corridor',
    subtitle: 'Commercial pad grading, multi-use path & signalized intersection widening',
    parish: 'Lafayette Parish',
    municipality: 'Broussard / Lafayette',
    coordinates: '30.1602° N, 91.9721° W',
    documentedDate: '2026-12-04',
    motif: 'corridor',
    corridor: 'I-49 South / Kaliste Saloom',
    phase: 'Site Prep',
    progressPercent: 28,
    estimatedCompletion: 'Q2 2028',
    summary:
      'Baseline earthwork and corridor widening documentation capturing early utility relocations and drainage culverts along the southern growth belt.',
    fieldNotes: [
      'Silt fencing, haul roads, and 48-inch reinforced concrete box culverts are staged along the eastern parcel.',
      'Aerial orthomosaic baseline established prior to vertical pad leasing and turn-lane striping.',
    ],
    tags: ['Site Prep', 'I-49 South', 'Corridor Widening'],
    milestones: [
      {
        date: '2026-09-10',
        label: 'Right-of-way clearing & baseline aerial orthomosaic',
        status: 'completed',
      },
      {
        date: '2026-11-19',
        label: 'Storm box culvert placement & surcharge earthwork',
        status: 'active',
      },
      {
        date: '2027-05-01',
        label: 'Asphalt binder course & commercial pad utility stubs',
        status: 'upcoming',
      },
      {
        date: '2028-04-15',
        label: 'Phase 1 commercial retail pads & multi-use path completion',
        status: 'upcoming',
      },
    ],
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
