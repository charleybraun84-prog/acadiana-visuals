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
    <article className="bg-white">
      {/* Editorial Title & Location Header */}
      <header className="mx-auto max-w-3xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <Link
          to={categoryMeta.route}
          className="text-xs font-medium text-[#0052CC] hover:underline"
        >
          ← {categoryMeta.title}
        </Link>

        <h1 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-[#0B1320] sm:text-5xl">
          {entry.title}
        </h1>

        <p className="mt-3 text-lg leading-relaxed text-[#475569]">{entry.subtitle}</p>

        <p className="mt-5 border-t border-slate-200 pt-4 text-xs text-[#475569]">
          {entry.municipality}, {entry.parish} · {entry.coordinates} · Updated{' '}
          {entry.documentedDate}
          {entry.yearEstablished ? ` · Est. ${entry.yearEstablished}` : ''}
          {entry.phase ? ` · ${entry.phase}` : ''}
        </p>
      </header>

      {/* Uncropped Wide Hero Photograph — Click Opens Full-Res Lightbox */}
      {entry.heroImage ? (
        <figure className="mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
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
            className="block w-full cursor-zoom-in bg-[#F1F5F9] focus:outline-none"
          >
            <ResponsiveR2Image
              src={entry.heroImage}
              alt={entry.heroImageAlt ?? entry.title}
              sizes="(max-width: 1280px) 100vw, 1152px"
              defaultWidth={1600}
              loading="eager"
              className="mx-auto block h-auto max-h-[85vh] w-full object-contain"
            />
          </button>
          <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 px-4 text-xs text-[#475569] sm:px-0">
            <span>{entry.heroImageAlt ?? entry.title}</span>
            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: entry.heroImage!,
                  alt: entry.heroImageAlt ?? entry.title,
                  caption: `${entry.title}, ${entry.municipality}, ${entry.parish}`,
                })
              }
              className="font-medium text-[#0052CC] hover:underline"
            >
              View full resolution
            </button>
          </figcaption>
        </figure>
      ) : (
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <VisualCover
            motif={entry.motif}
            category={entry.category}
            title={entry.title}
            className="aspect-[16/9] w-full"
          />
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

      {/* Story Prose */}
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <p className="text-lg leading-relaxed text-[#0B1320]">{entry.summary}</p>

        <div className="mt-6 space-y-5 text-base leading-relaxed text-[#475569]">
          {entry.fieldNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>

        {/* Construction Milestones (when applicable) */}
        {entry.milestones && entry.milestones.length > 0 && (
          <div className="mt-12 border-t border-slate-200 pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-2xl font-bold text-[#0B1320]">Construction timeline</h2>
              {typeof entry.progressPercent === 'number' && (
                <span className="font-mono text-sm font-semibold text-[#D97706]">
                  {entry.progressPercent}% complete
                </span>
              )}
            </div>

            {typeof entry.progressPercent === 'number' && (
              <div className="mt-4 h-1.5 w-full overflow-hidden bg-slate-200">
                <div
                  className={`h-full ${
                    entry.progressPercent === 100 ? 'bg-[#0052CC]' : 'bg-[#D97706]'
                  }`}
                  style={{ width: `${entry.progressPercent}%` }}
                />
              </div>
            )}

            <ol className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
              {entry.milestones.map((milestone) => (
                <li key={`${milestone.date}-${milestone.label}`} className="py-4">
                  <p className="font-mono text-xs text-[#475569]">
                    {milestone.date} · {milestone.status}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0B1320]">{milestone.label}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-[#475569]">
          <span>Topics: {entry.tags.join(', ')}</span>
          {entry.corridor && <span> · Corridor: {entry.corridor}</span>}
          {entry.estimatedCompletion && <span> · Target: {entry.estimatedCompletion}</span>}
        </div>
      </div>

      {/* Photo Gallery */}
      {entry.gallery && entry.gallery.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#0B1320]">Photos</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Click any photo to view it full size.
            </p>

            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {entry.gallery.map((photo) => (
                <figure key={photo.src}>
                  <button
                    type="button"
                    onClick={() => setLightboxImage(photo)}
                    className="block w-full cursor-zoom-in overflow-hidden bg-[#F1F5F9] focus:outline-none"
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
                  </button>
                  {photo.caption && (
                    <figcaption className="mt-2 text-xs text-[#475569]">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Stories */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#0B1320]">
              More in {categoryMeta.title}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <EntryCard key={item.id} entry={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
