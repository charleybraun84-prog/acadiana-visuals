import { Link } from 'react-router-dom';
import { ARCHIVE_ENTRIES } from '../data/catalog';

export function HeroSection() {
  const landmarkCount = ARCHIVE_ENTRIES.filter((e) => e.category === 'landmarks').length;
  const culturalCount = ARCHIVE_ENTRIES.filter(
    (e) => e.category === 'cultural-destinations',
  ).length;
  const commercialCount = ARCHIVE_ENTRIES.filter(
    (e) => e.category === 'commercial-development',
  ).length;
  const parishCount = new Set(ARCHIVE_ENTRIES.map((e) => e.parish)).size;

  return (
    <section className="bg-[#F5F3EF] py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-5 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
          South Louisiana Civic &amp; Visual Archive
        </p>

        <h1 className="font-heading mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-[#1C1B1A] sm:text-5xl">
          Documenting Acadiana’s Landmarks, Culture &amp; Growth
        </h1>

        <p className="mt-6 text-base leading-relaxed text-[#57534E] sm:text-lg">
          Acadiana Visuals is an independent regional media and civic documentation platform
          preserving architectural heritage, living cultural spaces, and chronological commercial
          construction milestones across South Louisiana.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium">
          <Link
            to="/landmarks"
            className="text-[#C87332] underline decoration-[#C87332]/60 underline-offset-4 transition hover:decoration-[#C87332]"
          >
            Explore Landmarks →
          </Link>
          <Link
            to="/cultural-destinations"
            className="text-[#1C1B1A] decoration-[#C87332] underline-offset-4 transition hover:underline"
          >
            Cultural Destinations →
          </Link>
          <Link
            to="/commercial-development"
            className="text-[#1C1B1A] decoration-[#C87332] underline-offset-4 transition hover:underline"
          >
            Commercial Progress →
          </Link>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-stone-300/80 pt-8 sm:grid-cols-4">
          <div>
            <dt className="text-xs text-[#57534E]">Local Landmarks</dt>
            <dd className="font-heading mt-1 text-2xl font-bold tracking-tight text-[#1C1B1A]">
              {landmarkCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">Cultural Hubs</dt>
            <dd className="font-heading mt-1 text-2xl font-bold tracking-tight text-[#1C1B1A]">
              {culturalCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">Commercial Builds</dt>
            <dd className="font-heading mt-1 text-2xl font-bold tracking-tight text-[#1C1B1A]">
              {commercialCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#57534E]">Parishes Covered</dt>
            <dd className="font-heading mt-1 text-2xl font-bold tracking-tight text-[#1C1B1A]">
              {parishCount}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
