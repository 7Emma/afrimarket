import Link from "next/link";
import { Home, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[78vh] items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#dbeafe,_transparent_45%),radial-gradient(circle_at_bottom_left,_#cffafe,_transparent_40%)]" />
      <section className="relative w-full max-w-2xl rounded-3xl border border-slate-200/70 bg-white/90 p-7 shadow-[0_18px_60px_-25px_rgba(15,23,42,0.35)] backdrop-blur md:p-9">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-2.5 text-blue-700">
            <SearchX size={18} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Erreur 404
          </p>
        </div>

        <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
          Page introuvable
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 md:text-base">
          La page demandee n&apos;existe pas ou a ete deplacee.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            <Home size={16} />
            Retour a l&apos;accueil
          </Link>
          <Link
            href="/products"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Voir les produits
          </Link>
        </div>
      </section>
    </main>
  );
}
