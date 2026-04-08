"use client";

import Link from "next/link";
import { SUPERMARKET_DEMO_PRODUCTS } from "@/app/lib/supermarket";

const arrivals = SUPERMARKET_DEMO_PRODUCTS.slice(0, 8).map((p, index) => ({
  ...p,
  freshness: index < 3 ? "Ajoute il y a 24h" : index < 6 ? "Ajoute il y a 3 jours" : "Ajoute cette semaine",
}));

export default function NouveautesPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .new-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        .new-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 84px 24px 96px;
        }

        .new-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 58% 82% at 84% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 46% 62% at 12% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
        }

        .new-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .new-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .new-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(26,115,232,0.15);
          border: 1px solid rgba(26,115,232,0.3);
          color: #7DBFFF;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: 100px;
          margin-bottom: 18px;
        }

        .new-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 4.5vw, 3.2rem);
          color: white;
          line-height: 1.08;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }

        .new-hero p {
          max-width: 620px;
          color: rgba(255,255,255,0.48);
          font-size: 0.96rem;
          line-height: 1.7;
          font-weight: 300;
        }

        .new-main {
          max-width: 1100px;
          margin: -34px auto 0;
          padding: 0 24px 72px;
          position: relative;
          z-index: 2;
        }

        .new-band {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 14px;
          color: white;
          padding: 16px 18px;
          margin-bottom: 18px;
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .new-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        @media (max-width: 980px) { .new-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .new-grid { grid-template-columns: 1fr; } }

        .new-card {
          text-decoration: none;
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          overflow: hidden;
          display: block;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .new-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(11,31,58,0.08);
        }

        .new-card-top {
          background: linear-gradient(135deg, #F4F8FF, #EEF7FB);
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .new-badge {
          font-size: 0.7rem;
          background: rgba(26,115,232,0.12);
          color: #1A73E8;
          border: 1px solid rgba(26,115,232,0.24);
          padding: 4px 8px;
          border-radius: 99px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .new-fresh {
          font-size: 0.72rem;
          color: #60758E;
          font-weight: 500;
        }

        .new-card-body {
          padding: 16px;
        }

        .new-cat {
          font-size: 0.74rem;
          color: #778BA4;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 7px;
        }

        .new-name {
          font-size: 1rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 8px;
          line-height: 1.35;
        }

        .new-desc {
          font-size: 0.86rem;
          color: #60758E;
          line-height: 1.55;
          min-height: 42px;
          margin-bottom: 14px;
        }

        .new-price {
          font-family: 'Playfair Display', serif;
          font-size: 1.35rem;
          color: #0B1F3A;
        }

        .new-bottom {
          margin-top: 24px;
          text-align: center;
        }

        .new-bottom a {
          display: inline-block;
          text-decoration: none;
          background: #0B1F3A;
          color: white;
          padding: 12px 20px;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 600;
        }
      `}</style>

      <div className="new-page">
        <section className="new-hero">
          <div className="new-hero-bg" />
          <div className="new-hero-grid" />
          <div className="new-hero-inner">
            <span className="new-pill">Arrivages recents</span>
            <h1>Nouveautes du supermarche</h1>
            <p>
              Les produits ajoutes recemment au catalogue. Cette selection change chaque semaine selon les stocks et les saisons.
            </p>
          </div>
        </section>

        <main className="new-main">
          <div className="new-band">
            <span>{arrivals.length} produits ajoutes recemment</span>
            <span>Mise a jour catalogue: hebdomadaire</span>
          </div>

          <div className="new-grid">
            {arrivals.map((product) => (
              <Link key={product.id} href="/products" className="new-card">
                <div className="new-card-top">
                  <span className="new-badge">Nouveau</span>
                  <span className="new-fresh">{product.freshness}</span>
                </div>

                <div className="new-card-body">
                  <div className="new-cat">{product.category}</div>
                  <h3 className="new-name">{product.name}</h3>
                  <p className="new-desc">{product.description}</p>
                  <div className="new-price">{product.price.toFixed(2)} EUR</div>
                </div>
              </Link>
            ))}
          </div>

          <div className="new-bottom">
            <Link href="/products">Voir tout le catalogue</Link>
          </div>
        </main>
      </div>
    </>
  );
}
