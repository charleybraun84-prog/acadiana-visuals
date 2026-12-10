import type { CategoryId, CoverMotif } from '../types/archive';

interface VisualCoverProps {
  motif: CoverMotif;
  category: CategoryId;
  title: string;
  className?: string;
}

const PALETTES: Record<
  CategoryId,
  { bgTop: string; bgBottom: string; accent: string; secondary: string; grid: string }
> = {
  landmarks: {
    bgTop: '#0B1320',
    bgBottom: '#132038',
    accent: '#3B82F6',
    secondary: '#E2E8F0',
    grid: '#1E3A5F',
  },
  'cultural-destinations': {
    bgTop: '#0F172A',
    bgBottom: '#1E293B',
    accent: '#60A5FA',
    secondary: '#E2E8F0',
    grid: '#334155',
  },
  'commercial-development': {
    bgTop: '#0B1320',
    bgBottom: '#172030',
    accent: '#D97706',
    secondary: '#E2E8F0',
    grid: '#283548',
  },
};

function renderMotifArt(motif: CoverMotif, accent: string, secondary: string) {
  switch (motif) {
    case 'cathedral':
    case 'church':
      return (
        <g stroke={secondary} strokeWidth="2" fill="none">
          <path d="M120 190 V110 L148 70 L176 110 V190" />
          <path d="M224 190 V110 L252 70 L280 110 V190" />
          <path d="M176 190 V128 L200 102 L224 128 V190" fill={accent} fillOpacity="0.16" />
          <circle cx="200" cy="144" r="11" stroke={accent} />
          <path d="M84 190 H316" stroke={accent} strokeWidth="2.5" />
          <path d="M148 52 V70 M141 60 H155" stroke={accent} />
          <path d="M252 52 V70 M245 60 H259" stroke={accent} />
        </g>
      );
    case 'bridge':
      return (
        <g stroke={secondary} strokeWidth="2" fill="none">
          <path d="M40 164 H360" stroke={accent} strokeWidth="3" />
          <path d="M110 195 V75 H132 V195" />
          <path d="M268 195 V75 H290 V195" />
          <path d="M132 126 L166 96 H234 L268 126" fill={accent} fillOpacity="0.15" />
          <path d="M132 164 L166 126 L200 164 L234 126 L268 164" />
          <path d="M45 190 Q120 178 200 190 T355 190" stroke={accent} strokeOpacity="0.5" />
        </g>
      );
    case 'courthouse':
    case 'tower':
      return (
        <g stroke={secondary} strokeWidth="2" fill="none">
          <rect x="148" y="64" width="104" height="130" rx="2" fill={accent} fillOpacity="0.1" />
          <path d="M168 64 V194 M190 64 V194 M212 64 V194 M234 64 V194" strokeOpacity="0.55" />
          <path d="M148 92 H252 M148 122 H252 M148 152 H252" stroke={accent} strokeOpacity="0.65" />
          <path d="M110 194 H290" stroke={accent} strokeWidth="3" />
        </g>
      );
    case 'folklife':
    case 'gardens':
      return (
        <g stroke={secondary} strokeWidth="2" fill="none">
          <path d="M60 184 Q130 144 200 170 T340 156" stroke={accent} strokeWidth="2.5" />
          <path d="M140 168 L140 124 L196 92 L252 124 V168" fill={accent} fillOpacity="0.16" />
          <path d="M124 126 L196 84 L268 126" stroke={accent} strokeWidth="2.5" />
          <circle cx="96" cy="108" r="24" strokeOpacity="0.5" />
          <circle cx="304" cy="100" r="30" stroke={accent} strokeOpacity="0.45" />
        </g>
      );
    case 'arts':
    case 'plaza':
    case 'theater':
      return (
        <g stroke={secondary} strokeWidth="2" fill="none">
          <path d="M84 186 H316" stroke={accent} strokeWidth="2.5" />
          <path d="M108 186 V108 Q200 54 292 108 V186" fill={accent} fillOpacity="0.14" />
          <path d="M138 186 V126 Q200 92 262 126 V186" stroke={accent} />
          <circle cx="200" cy="138" r="14" stroke={secondary} />
          <path d="M74 108 H108 M292 108 H326" strokeOpacity="0.5" />
        </g>
      );
    case 'airport':
    case 'corridor':
      return (
        <g stroke={secondary} strokeWidth="2" fill="none">
          <path d="M40 182 L152 118 H248 L360 182" stroke={accent} strokeWidth="2.5" />
          <path d="M200 118 V192" strokeDasharray="6 6" stroke={accent} />
          <path d="M110 110 H290 L264 78 H136 Z" fill={accent} fillOpacity="0.16" />
          <path d="M168 78 V54 H232 V78" />
        </g>
      );
    case 'oilcenter':
    case 'medical':
    case 'pavilion':
    default:
      return (
        <g stroke={secondary} strokeWidth="2" fill="none">
          <rect x="92" y="106" width="84" height="84" fill={accent} fillOpacity="0.14" />
          <rect x="176" y="74" width="128" height="116" fill={secondary} fillOpacity="0.06" />
          <path d="M176 104 H304 M176 134 H304 M176 164 H304" stroke={accent} strokeOpacity="0.7" />
          <path d="M240 48 V74 M240 48 L296 64" stroke={accent} strokeWidth="2.5" />
          <path d="M68 190 H332" stroke={accent} strokeWidth="2.5" />
        </g>
      );
  }
}

export function VisualCover({
  motif,
  category,
  title,
  className = '',
}: VisualCoverProps) {
  const palette = PALETTES[category];

  return (
    <div
      className={`relative overflow-hidden bg-[#0B1320] ${className}`}
      role="img"
      aria-label={`Architectural diagram for ${title}`}
    >
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`grad-${motif}-${category}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.bgTop} />
            <stop offset="100%" stopColor={palette.bgBottom} />
          </linearGradient>
          <pattern id={`grid-${motif}-${category}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke={palette.grid}
              strokeWidth="0.7"
              strokeOpacity="0.6"
            />
          </pattern>
        </defs>

        <rect width="400" height="220" fill={`url(#grad-${motif}-${category})`} />
        <rect width="400" height="220" fill={`url(#grid-${motif}-${category})`} />

        {/* Viewfinder corner registration marks */}
        <path
          d="M18 34 V18 H34 M366 18 H382 V34 M18 186 V202 H34 M366 202 H382 V186"
          fill="none"
          stroke={palette.accent}
          strokeWidth="1.5"
          strokeOpacity="0.75"
        />

        {renderMotifArt(motif, palette.accent, palette.secondary)}
      </svg>
    </div>
  );
}
