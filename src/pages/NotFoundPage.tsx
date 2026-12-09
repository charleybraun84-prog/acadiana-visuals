import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C88A2B]">
        404 — Archive Record Not Found
      </p>
      <h1 className="mt-3 text-4xl font-bold text-[#0F171A]">
        This dossier is not in the regional index
      </h1>
      <p className="mt-3 text-base text-slate-600">
        The requested route or entry slug could not be located. Return to the homepage or browse
        one of the three primary civic channels.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F171A] px-5 py-2.5 text-sm font-semibold text-[#F6F4EF]"
        >
          <ArrowLeft className="h-4 w-4 text-[#C88A2B]" />
          Return Home
        </Link>
        <Link
          to="/landmarks"
          className="rounded-xl border border-[#0F171A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F171A]"
        >
          Local Landmarks
        </Link>
        <Link
          to="/commercial-development"
          className="rounded-xl border border-[#0F171A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F171A]"
        >
          Commercial Progress
        </Link>
      </div>
    </section>
  );
}
