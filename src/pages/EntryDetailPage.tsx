import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Maximize2,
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
      {/* Full-Width Uncropped Hero Image */}
      {entry.heroImage && (
        <div className="relative w-full border-b border-slate-200 bg-[#0B1320]">
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: entry.heroImage!,
                alt: entry.heroImageAlt ?? entry.title,
                caption: `${entry.title}, ${entry.municipality}, ${entry.parish}`,
              })
            }
            aria-label={`Open full-resolution photo of ${entry.title}`}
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
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-[#0B1320]/90 px-3 py-1.5 text-xs font-medium text-white transition group-hover:bg-[#0052CC]">
              <Maximize2 className="h-3.5 w-3.5" />
              Open full photo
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

      {/* Clean Light Editorial Header Band */}
      <section className="border-b border-slate-200 bg-[#F1F5F9]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to={categoryMeta.route}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0052CC] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {categoryMeta.title}
          </Link>

          <div
            className={`mt-5 ${
              entry.heroImage ? 'max-w-3xl' : 'grid items-start gap-8 lg:grid-cols-12'
            }`}
          >
            <div className={entry.heroImage ? '' : 'lg:col-span-7'}>
              <p className="text-xs font-semibold text-[#0052CC]">
                {categoryMeta.title}
                {entry.yearEstablished ? ` · Est. ${entry.yearEstablished}` : ''}
                {entry.phase ? ` · ${entry.phase}` : ''}
              </p>

              <h1 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#0B1320] sm:text-4xl">
                {entry.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {entry.subtitle}
              </p>

              <dl className="mt-6 grid gap-4 border-t border-slate-300/80 pt-5 sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                    <MapPin className="h-3.5 w-3.5 text-[#0052CC]" />
                    Location
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#0B1320]">
                    {entry.municipality}, {entry.parish}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                    <Compass className="h-3.5 w-3.5 text-[#0052CC]" />
                    Coordinates
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-semibold text-[#0B1320]">
                    {entry.coordinates}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                    <Calendar className="h-3.5 w-3.5 text-[#0052CC]" />
                    Updated
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-semibold text-[#0B1320]">
                    {entry.documentedDate}
                  </dd>
                </div>
              </dl>
            </div>

            {!entry.heroImage && (
              <div className="lg:col-span-5">
                <VisualCover
                  motif={entry.motif}
                  category={entry.category}
                  title={entry.title}
                  className="aspect-[16/10] w-full rounded-lg border border-slate-200"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0B1320]">About This Spot</h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">{entry.summary}</p>

              <h3 className="mt-8 text-lg font-bold text-[#0B1320]">What to Know</h3>
              <ul className="mt-4 space-y-3.5">
                {entry.fieldNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#0B1320]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {entry.gallery && entry.gallery.length > 0 && (
              <div className="border-t border-slate-200 pt-10">
                <h2 className="text-2xl font-bold text-[#0B1320]">Photo Gallery</h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Select any photo to open it in full resolution.
                </p>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {entry.gallery.map((photo) => (
                    <figure
                      key={photo.src}
                      className="group overflow-hidden rounded-lg border border-slate-200 bg-white"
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
                          className="h-auto w-full object-cover"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-sm bg-[#0B1320]/90 px-2.5 py-1 text-[11px] font-medium text-white transition group-hover:bg-[#0052CC]">
                          <Maximize2 className="h-3 w-3" />
                          Full res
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
              <div className="border-t border-slate-200 pt-10">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="text-2xl font-bold text-[#0B1320]">Construction Timeline</h2>
                  {typeof entry.progressPercent === 'number' && (
                    <span className="font-mono text-sm font-semibold text-[#D97706]">
                      {entry.progressPercent}% Complete
                    </span>
                  )}
                </div>

                {typeof entry.progressPercent === 'number' && (
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${
                        entry.progressPercent === 100 ? 'bg-[#0052CC]' : 'bg-[#D97706]'
                      }`}
                      style={{ width: `${entry.progressPercent}%` }}
                    />
                  </div>
                )}

                <ol className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                  {entry.milestones.map((milestone) => (
                    <li
                      key={`${milestone.date}-${milestone.label}`}
                      className="flex items-start gap-3.5 py-4"
                    >
                      {milestone.status === 'completed' ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]" />
                      ) : milestone.status === 'active' ? (
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                      ) : (
                        <span className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-slate-300" />
                      )}
                      <div>
                        <p className="font-mono text-xs text-[#475569]">
                          {milestone.date} · {milestone.status}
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

          <aside className="lg:col-span-4">
            <div className="rounded-lg border border-slate-200 bg-[#F1F5F9] p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1320]">
                Topics
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0B1320]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {entry.corridor && (
                <div className="mt-5 border-t border-slate-200 pt-4 text-sm">
                  <p className="text-xs font-medium text-[#475569]">Corridor</p>
                  <p className="mt-0.5 font-semibold text-[#0B1320]">{entry.corridor}</p>
                </div>
              )}

              {entry.estimatedCompletion && (
                <div className="mt-4 border-t border-slate-200 pt-4 text-sm">
                  <p className="text-xs font-medium text-[#475569]">Target Delivery</p>
                  <p className="mt-0.5 font-semibold text-[#0B1320]">
                    {entry.estimatedCompletion}
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-14 border-t border-slate-200 pt-10">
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
