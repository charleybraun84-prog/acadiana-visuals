import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ARCHIVE_ENTRIES } from '../data/catalog';
import { ResponsiveR2Image } from './ResponsiveR2Image';

export function HeroSection() {
  const leadFeature = ARCHIVE_ENTRIES.find((entry) => entry.heroImage);

  return (
    <section className="bg-[#0F172A] text-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#1D4ED8] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Acadiana, Louisiana
            </span>
            <h1 className="font-display mt-4 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl">
              Visual stories from across Acadiana.
            </h1>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-300 sm:text-base">
            Photography and field notes from Lafayette, Breaux Bridge, and the surrounding
            parishes.
          </p>
        </div>

        {leadFeature && leadFeature.heroImage && (
          <figure className="mt-10">
            <Link
              to={`/${leadFeature.category}/${leadFeature.slug}`}
              className="block overflow-hidden rounded-xl bg-slate-900 shadow-2xl"
            >
              <ResponsiveR2Image
                src={leadFeature.heroImage}
                alt={leadFeature.heroImageAlt ?? leadFeature.title}
                sizes="(max-width: 1280px) 100vw, 1152px"
                widths={[640, 1600]}
                defaultWidth={1600}
                loading="eager"
                className="mx-auto block h-auto max-h-[75vh] w-full object-contain"
              />
            </Link>

            <figcaption className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 font-semibold text-sky-300">
                    Cover Story
                  </span>
                  <span className="text-slate-300">
                    {leadFeature.municipality}, {leadFeature.parish}
                  </span>
                  <span className="font-mono text-slate-400">{leadFeature.documentedDate}</span>
                </div>

                <h2 className="font-display mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                  <Link
                    to={`/${leadFeature.category}/${leadFeature.slug}`}
                    className="transition hover:text-sky-300"
                  >
                    {leadFeature.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {leadFeature.summary}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  to={`/${leadFeature.category}/${leadFeature.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  Read feature story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
