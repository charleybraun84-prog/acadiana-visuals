import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="bg-[#F5F3EF] py-24">
      <div className="mx-auto max-w-2xl px-5 sm:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
          404 — Archive Record Not Found
        </p>
        <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
          This dossier is not in the regional index
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#57534E]">
          The requested route or entry slug could not be located. Return to the homepage or browse
          one of the three primary civic channels.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium">
          <Link
            to="/"
            className="text-[#C87332] underline decoration-[#C87332]/50 underline-offset-4 transition hover:decoration-[#C87332]"
          >
            ← Return Home
          </Link>
          <Link
            to="/landmarks"
            className="text-[#1C1B1A] decoration-[#C87332] underline-offset-4 transition hover:underline"
          >
            Local Landmarks
          </Link>
          <Link
            to="/commercial-development"
            className="text-[#1C1B1A] decoration-[#C87332] underline-offset-4 transition hover:underline"
          >
            Commercial Progress
          </Link>
        </div>
      </div>
    </section>
  );
}
