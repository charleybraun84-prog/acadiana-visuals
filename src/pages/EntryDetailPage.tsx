import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EntryCard } from '../components/EntryCard';
import { ImageLightbox, ResponsiveR2Image } from '../components/ResponsiveR2Image';
import { VisualCover } from '../components/VisualCover';
import { CATEGORY_MAP, getEntriesByCategory, getEntryBySlug } from '../data/catalog';
import type { CategoryId } from '../types/archive';
import { NotFoundPage } from './NotFoundPage';

const CATEGORY_BADGE: Record<CategoryId, string> = {
  landmarks: 'bg-[#0F766E] text-white',
  'cultural-destinations': 'bg-[#1D4ED8] text-white',
  'commercial-development': 'bg-[#D97706] text-white',
};

const FACTS_TINT: Record<CategoryId, string> = {
  landmarks: 'bg-[#F0FDFA] border-[#0F766E]/15',
  'cultural-destinations': 'bg-[#EFF6FF] border-[#1D4ED8]/15',
  'commercial-development': 'bg-[#FFFBEB] border-[#D97706]/20',
};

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
    <article className="bg-[#FAFAF9]">
      {/* Magazine Feature Headline */}
      <header className="mx-auto max-w-4xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={categoryMeta.route}
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider transition hover:opacity-90 ${
              CATEGORY_BADGE[entry.category]
            }`}
          >
            {categoryMeta.title}
          </Link>
          {entry.yearEstablished && (
            <span className="font-mono text-xs text-slate-500">
              Est. {entry.yearEstablished}
            </span>
          )}
          {entry.phase && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
              {entry.phase}
            </span>
          )}
        </div>

        <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl">
          {entry.title}
        </h1>

        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">{entry.subtitle}</p>
      </header>

      {/* Uncropped Hero Photograph — Click Opens Full-Res Lightbox */}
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
            className="block w-full cursor-zoom-in overflow-hidden bg-[#0F172A] focus:outline-none sm:rounded-xl"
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
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 px-4 text-xs text-slate-500 sm:px-0">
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
              className="font-semibold text-[#1D4ED8] hover:underline"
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
            className="aspect-[16/9] w-full rounded-xl"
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

      {/* Tinted Quick-Facts Strip + Magazine Body */}
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
        <dl
          className={`grid gap-4 rounded-xl border p-5 sm:grid-cols-3 ${
            FACTS_TINT[entry.category]
          }`}
        >
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Location
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
              {entry.municipality}, {entry.parish}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Coordinates
            </dt>
            <dd className="mt-1 font-mono text-xs font-semibold text-[#0F172A]">
              {entry.coordinates}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Updated
            </dt>
            <dd className="mt-1 font-mono text-xs font-semibold text-[#0F172A]">
              {entry.documentedDate}
            </dd>
          </div>
        </dl>

        <div className="mx-auto mt-10 max-w-2xl">
          <p className="text-lg leading-relaxed text-[#0F172A]">{entry.summary}</p>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600">
            {entry.fieldNotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>

          {entry.milestones && entry.milestones.length > 0 && (
            <div className="mt-12 rounded-xl border border-amber-200 bg-[#FFFBEB] p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Construction timeline
                </h2>
                {typeof entry.progressPercent === 'number' && (
                  <span className="font-mono text-sm font-bold text-[#B45309]">
                    {entry.progressPercent}% complete
                  </span>
                )}
              </div>

              {typeof entry.progressPercent === 'number' && (
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-amber-200">
                  <div
                    className="h-full rounded-full bg-[#D97706]"
                    style={{ width: `${entry.progressPercent}%` }}
                  />
                </div>
              )}

              <ol className="mt-6 divide-y divide-amber-200/70 border-t border-amber-200/70">
                {entry.milestones.map((milestone) => (
                  <li key={`${milestone.date}-${milestone.label}`} className="py-3.5">
                    <p className="font-mono text-xs text-slate-500">
                      {milestone.date} · {milestone.status}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0F172A]">{milestone.label}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-6">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-200/70 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
            {entry.corridor && (
              <span className="text-xs text-slate-500">· Corridor: {entry.corridor}</span>
            )}
            {entry.estimatedCompletion && (
              <span className="text-xs text-slate-500">
                · Target: {entry.estimatedCompletion}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Photo Gallery */}
      {entry.gallery && entry.gallery.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">Photo Gallery</h2>
              <p className="text-xs text-slate-500">Click any photo to view full size</p>
            </div>

            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {entry.gallery.map((photo) => (
                <figure key={photo.src}>
                  <button
                    type="button"
                    onClick={() => setLightboxImage(photo)}
                    className="block w-full cursor-zoom-in overflow-hidden rounded-xl bg-slate-100 focus:outline-none"
                  >
                    <ResponsiveR2Image
                      src={photo.src}
                      alt={photo.alt}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      widths={[640]}
                      defaultWidth={640}
                      loading="lazy"
                      className="h-auto w-full object-cover transition duration-300 hover:scale-[1.02]"
                    />
                  </button>
                  {photo.caption && (
                    <figcaption className="mt-2.5 text-xs font-medium text-slate-600">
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
        <section className="border-t border-slate-200 bg-[#FAFAF9] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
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
