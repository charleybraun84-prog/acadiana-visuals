import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-xl">
        <p className="font-mono text-xs font-semibold text-[#0052CC]">404</p>
        <h1 className="mt-2 text-3xl font-bold text-[#0B1320] sm:text-4xl">
          Page not found.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#475569]">
          We could not find that page in the archive. Head back to the home page or jump straight
          to one of the sections below.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0052CC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0043A8]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
          <Link
            to="/cultural-destinations"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1320] hover:border-[#0052CC]"
          >
            See cultural destinations
          </Link>
          <Link
            to="/commercial-development"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1320] hover:border-[#0052CC]"
          >
            Check commercial builds
          </Link>
        </div>
      </div>
    </section>
  );
}
