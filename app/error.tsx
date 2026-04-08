"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, Home, RefreshCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <main className="relative flex min-h-[78vh] items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#dbeafe,_transparent_45%),radial-gradient(circle_at_bottom_left,_#ccfbf1,_transparent_40%)]" />
      <section className="relative w-full max-w-2xl rounded-3xl border border-slate-200/70 bg-white/90 p-7 shadow-[0_18px_60px_-25px_rgba(15,23,42,0.35)] backdrop-blur md:p-9">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-red-100 p-2.5 text-red-600">
            <AlertTriangle size={18} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-600">
            Erreur de page
          </p>
        </div>

        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Une erreur est survenue
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 md:text-base">
          Le contenu n&apos;a pas pu se charger correctement. Tu peux reessayer
          maintenant ou revenir a l&apos;accueil.
        </p>

        {error.digest ? (
          <p className="mt-4 inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-500">
            Reference: {error.digest}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            <RefreshCcw size={16} />
            Reessayer
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <Home size={16} />
            Retour a l&apos;accueil
          </Link>
        </div>
      </section>
    </main>
  );
}
