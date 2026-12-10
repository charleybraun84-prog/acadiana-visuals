import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Maximize2,
  MapPin,
  Tag,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EntryCard } from '../components/EntryCard';
import { ImageLightbox, ResponsiveR2Image } from '../components/ResponsiveR2Image';
import { VisualCover } from '../components/VisualCover';
import { CATEGORY_MAP, getEntriesByCategory, getEntryBySlug } from '../data/catalog';
import { NotFoundPage } from './NotFoundPage';

export function EntryDetailPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const entry = getEntryBySlug(category, slug);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  if (!entry) {
    return <NotFoundPage />;
  }

  const categoryMeta = CATEGORY_MAP[entry.category];
  const related = getEntriesByCategory(entry.category)
    .filter((item) => item.id !== entry.id)
    .slice(0, 3);

  return (
    <div>
      {/* Full-Width Uncropped Hero Image (click for full-resolution lightbox) */}
      {entry.heroImage && (
        <div className="relative w-full bg-[#0B1320]">
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: entry.heroImage!,
                alt: entry.heroImageAlt ?? entry.title,
                caption: `${entry.title} — ${entry.municipality}, ${entry.parish}`,
              })
            }
            aria-label={`View full-resolution photo of ${entry.title}`}
            className="group relative block w-full cursor-zoom-in focus:outline-none"
          >
            <ResponsiveR2Image
              src={entry.heroImage}
              alt={entry.heroImageAlt ?? entry.title}
              sizes="100vw"
              defaultWidth={1600}
              loading="eager"
              className="mx-auto block h-auto max-h-[85vh] w-full object-contain"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0B1320]/80 px-3 py-1.5 text-xs font-medium text-white opacity-90 backdrop-blur-xs transition group-hover:bg-[#0052CC]">
              <Maximize2 className="h-3.5 w-3.5" />
              View Full Resolution
            </span>
          </button>
        </div>
      )}

      {lightboxImage && (
        <ImageLightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          caption={lightboxImage.caption}
          onClose={() => setLightboxImage(null)}
        />
      )}

      <section className="bg-[#0B1320] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to={categoryMeta.route}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#60A5FA] hover:text-[#93C5FD]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {categoryMeta.title}
          </Link>

          <div
            className={`mt-6 ${
              entry.heroImage ? 'max-w-4xl' : 'grid items-center gap-8 lg:grid-cols-12'
            }`}
          >
            <div className={entry.heroImage ? '' : 'lg:col-span-7'}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0052CC]/30 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
                  {categoryMeta.title}
                </span>
                {entry.yearEstablished && (
                  <span className="font-mono rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300">
                    Est. {entry.yearEstablished}
                  </span>
                )}
                {entry.phase && (
                  <span className="rounded-full bg-[#D97706]/25 px-3 py-1 text-xs font-semibold text-[#FCD34D]">
                    {entry.phase}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                {entry.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {entry.subtitle}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-[#60A5FA]" />
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {entry.municipality}, {entry.parish}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Compass className="h-3.5 w-3.5 text-[#60A5FA]" />
                    Coordinates
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold">{entry.coordinates}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-[#60A5FA]" />
                    Updated
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold">{entry.documentedDate}</p>
                </div>
              </div>
            </div>

            {!entry.heroImage && (
              <div className="lg:col-span-5">
                <VisualCover
                  motif={entry.motif}
                  category={entry.category}
                  title={entry.title}
                  className="aspect-[16/10] w-full rounded-2xl border border-white/15 shadow-2xl"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-[#0B1320]/10 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold text-[#0B1320]">About This Spot</h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">{entry.summary}</p>

              <h3 className="mt-8 text-lg font-bold text-[#0B1320]">What to Know</h3>
              <ul className="mt-3 space-y-3">
                {entry.fieldNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 rounded-xl bg-[#F1F5F9] p-4 text-sm leading-relaxed text-[#0B1320]"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0052CC]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {entry.gallery && entry.gallery.length > 0 && (
              <div className="rounded-2xl border border-[#0B1320]/10 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-2xl font-bold text-[#0B1320]">Photo Gallery</h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Select any photo to view it in full resolution.
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {entry.gallery.map((photo) => (
                    <figure
                      key={photo.src}
                      className="group overflow-hidden rounded-xl border border-[#0B1320]/10 bg-[#F1F5F9]"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxImage(photo)}
                        className="relative block w-full cursor-zoom-in overflow-hidden bg-[#0B1320] focus:outline-none"
                      >
                        <ResponsiveR2Image
                          src={photo.src}
                          alt={photo.alt}
                          sizes="(max-width: 640px) 100vw, 50vw"
                          widths={[640]}
                          defaultWidth={640}
                          loading="lazy"
                          className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#0B1320]/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 transition group-hover:bg-[#0052CC]">
                          <Maximize2 className="h-3 w-3" />
                          Full Res
                        </span>
                      </button>
                      {photo.caption && (
                        <figcaption className="px-3.5 py-2.5 text-xs text-[#475569]">
                          {photo.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {entry.milestones && entry.milestones.length > 0 && (
              <div className="rounded-2xl border border-[#0B1320]/10 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#D97706]">
                      Construction Timeline
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-[#0B1320]">
                      Milestone &amp; Phase Log
                    </h2>
                  </div>
                  {typeof entry.progressPercent === 'number' && (
                    <span className="font-mono rounded-xl bg-[#0B1320] px-4 py-2 text-sm font-bold text-[#F59E0B]">
                      {entry.progressPercent}% Complete
                    </span>
                  )}
                </div>

                {typeof entry.progressPercent === 'number' && (
                  <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#0B1320]/10">
                    <div
                      className={`h-full rounded-full ${
                        entry.progressPercent === 100 ? 'bg-[#0052CC]' : 'bg-[#D97706]'
                      }`}
                      style={{ width: `${entry.progressPercent}%` }}
                    />
                  </div>
                )}

                <ol className="mt-6 space-y-4">
                  {entry.milestones.map((milestone) => (
                    <li
                      key={`${milestone.date}-${milestone.label}`}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-[#F1F5F9] p-4"
                    >
                      {milestone.status === 'completed' ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]" />
                      ) : milestone.status === 'active' ? (
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                      ) : (
                        <span className="mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-slate-300" />
                      )}
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#475569]">
                          {milestone.date} · {milestone.status.toUpperCase()}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[#0B1320]">
                          {milestone.label}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#0B1320]/10 bg-white p-6 shadow-xs">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0B1320]">
                <Tag className="h-4 w-4 text-[#0052CC]" />
                Index Tags
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[#F1F5F9] px-3 py-1.5 text-xs font-semibold text-[#0B1320]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {entry.corridor && (
                <div className="mt-6 border-t border-slate-100 pt-4 text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#475569]">
                    Development Corridor
                  </p>
                  <p className="mt-1 font-semibold text-[#0B1320]">{entry.corridor}</p>
                </div>
              )}

              {entry.estimatedCompletion && (
                <div className="mt-4 border-t border-slate-100 pt-4 text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#475569]">
                    Target Delivery
                  </p>
                  <p className="mt-1 font-semibold text-[#0B1320]">
                    {entry.estimatedCompletion}
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-14 border-t border-[#0B1320]/10 pt-10">
            <h2 className="text-2xl font-bold text-[#0B1320]">
              More in {categoryMeta.title}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <EntryCard key={item.id} entry={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
