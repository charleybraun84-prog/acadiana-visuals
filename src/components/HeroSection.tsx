import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ARCHIVE_ENTRIES } from '../data/catalog';
import { ResponsiveR2Image } from './ResponsiveR2Image';

export function HeroSection() {
  const leadFeature = ARCHIVE_ENTRIES.find((entry) => entry.heroImage);

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#0052CC]">
              Lafayette &amp; Surrounding Acadiana
            </p>

            <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-[#0B1320] sm:text-5xl">
              Visual stories of Acadiana’s landmarks, culture, and growth.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Acadiana Visuals documents the places that make South Louisiana home, from quiet
              cypress swamps and local landmarks to new commercial builds taking shape along our
              growing corridors.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {leadFeature && (
                <Link
                  to={`/${leadFeature.category}/${leadFeature.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0052CC] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0043A8]"
                >
                  Read Lake Martin story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link
                to="/commercial-development"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1320] transition hover:border-[#0052CC] hover:text-[#0052CC]"
              >
                Check commercial builds
              </Link>
            </div>
          </div>

          {leadFeature && leadFeature.heroImage && (
            <figure className="lg:col-span-6">
              <Link
                to={`/${leadFeature.category}/${leadFeature.slug}`}
                className="block overflow-hidden rounded-lg border border-slate-200 bg-[#F1F5F9]"
              >
                <ResponsiveR2Image
                  src={leadFeature.heroImage}
                  alt={leadFeature.heroImageAlt ?? leadFeature.title}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  widths={[640, 1600]}
                  defaultWidth={1600}
                  loading="eager"
                  className="h-auto w-full object-cover"
                />
              </Link>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#475569]">
                <span>
                  Featured: <strong className="font-medium text-[#0B1320]">{leadFeature.title}</strong>,{' '}
                  {leadFeature.municipality}
                </span>
                <span className="font-mono">{leadFeature.documentedDate}</span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
