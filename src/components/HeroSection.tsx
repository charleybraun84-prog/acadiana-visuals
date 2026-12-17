import { Link } from 'react-router-dom';
import { ARCHIVE_ENTRIES } from '../data/catalog';
import { ResponsiveR2Image } from './ResponsiveR2Image';

export function HeroSection() {
  const leadFeature = ARCHIVE_ENTRIES.find((entry) => entry.heroImage);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-[#0B1320] sm:text-5xl">
            Visual stories from Lafayette, Breaux Bridge, and across Acadiana.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Photography and field notes covering South Louisiana’s landmarks, swamps, cultural
            spots, and commercial growth.
          </p>
        </div>

        {leadFeature && leadFeature.heroImage && (
          <figure className="mt-10">
            <Link
              to={`/${leadFeature.category}/${leadFeature.slug}`}
              className="block overflow-hidden bg-[#F1F5F9]"
            >
              <ResponsiveR2Image
                src={leadFeature.heroImage}
                alt={leadFeature.heroImageAlt ?? leadFeature.title}
                sizes="(max-width: 1280px) 100vw, 1152px"
                widths={[640, 1600]}
                defaultWidth={1600}
                loading="eager"
                className="h-auto w-full object-cover"
              />
            </Link>

            <figcaption className="mt-4 grid gap-4 border-b border-slate-200 pb-8 md:grid-cols-12 md:items-baseline">
              <div className="md:col-span-8">
                <p className="text-xs font-medium text-[#475569]">
                  {leadFeature.municipality}, {leadFeature.parish} · {leadFeature.documentedDate}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#0B1320]">
                  <Link
                    to={`/${leadFeature.category}/${leadFeature.slug}`}
                    className="hover:text-[#0052CC]"
                  >
                    {leadFeature.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
                  {leadFeature.summary}
                </p>
              </div>

              <div className="md:col-span-4 md:text-right">
                <Link
                  to={`/${leadFeature.category}/${leadFeature.slug}`}
                  className="text-sm font-semibold text-[#0052CC] underline underline-offset-4 hover:text-[#0043A8]"
                >
                  Read the Lake Martin story →
                </Link>
              </div>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
