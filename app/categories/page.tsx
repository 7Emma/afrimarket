"use client";

import Link from "next/link";
import { useState } from "react";
import { SUPERMARKET_CATEGORIES as categories } from "@/app/lib/supermarket";

const sortOptions = [
  { value: "default", label: "Par défaut" },
  { value: "popular", label: "Populaires" },
  { value: "products", label: "Plus de produits" },
  { value: "az", label: "A–Z" },
];

export default function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = categories
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "products") return b.productCount - a.productCount;
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "popular") return b.productCount - a.productCount;
      return a.id - b.id;
    });

  const totalProducts = categories.reduce((s, c) => s + c.productCount, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .cats-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
        }

        /* ── HERO ── */
        .cats-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 80px 24px 96px;
          text-align: center;
        }

        .cats-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 60% 80% at 80% 15%, rgba(26,115,232,0.32) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 15% 80%, rgba(10,175,184,0.22) 0%, transparent 55%);
          pointer-events: none;
        }

        .cats-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .cats-hero-inner {
          position: relative; z-index: 1;
          max-width: 640px;
          margin: 0 auto;
        }

        .cats-hero-pill {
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
          margin-bottom: 20px;
        }

        .cats-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 5vw, 3.4rem);
          font-weight: 700;
          color: white;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }

        .cats-hero h1 span {
          background: linear-gradient(135deg, #4FC3F7, #0AAFB8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cats-hero p {
          color: rgba(255,255,255,0.45);
          font-size: 0.97rem;
          font-weight: 300;
          line-height: 1.7;
          margin-bottom: 32px;
        }

        /* Hero stats strip */
        .cats-hero-stats {
          display: flex;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
        }

        .cats-hero-stat {
          text-align: center;
        }

        .cats-hero-stat strong {
          display: block;
          font-family: 'Playfair Display', serif;
          font-size: 1.6rem;
          font-weight: 700;
          color: white;
        }

        .cats-hero-stat span {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.3);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 500;
        }

        /* ── TOOLBAR ── */
        .cats-toolbar {
          max-width: 1100px;
          margin: -24px auto 0;
          padding: 0 24px;
          position: relative;
          z-index: 2;
        }

        .cats-toolbar-inner {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          box-shadow: 0 8px 32px rgba(11,31,58,0.07);
        }

        .search-wrap {
          flex: 1;
          min-width: 180px;
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          color: #B0BAC9;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 10px 14px 10px 36px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          color: #0B1F3A;
          background: #F5F8FF;
          border: 1.5px solid #E2E9F5;
          border-radius: 9px;
          outline: none;
          transition: all 0.2s;
        }

        .search-input::placeholder { color: #B0BAC9; font-weight: 300; }
        .search-input:focus { border-color: #1A73E8; background: white; }

        .sort-select {
          padding: 10px 34px 10px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          color: #0B1F3A;
          background: #F5F8FF;
          border: 1.5px solid #E2E9F5;
          border-radius: 9px;
          outline: none;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='11' height='7' viewBox='0 0 11 7' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5.5 6L10 1' stroke='%23B0BAC9' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
          transition: border-color 0.2s;
        }

        .sort-select:focus { border-color: #1A73E8; }

        .view-toggles {
          display: flex;
          gap: 4px;
          background: #F5F8FF;
          border: 1.5px solid #E2E9F5;
          border-radius: 9px;
          padding: 4px;
        }

        .view-btn {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          border: none;
          background: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.18s;
          color: #B0BAC9;
        }

        .view-btn.active {
          background: white;
          color: #1A73E8;
          box-shadow: 0 1px 4px rgba(11,31,58,0.1);
        }

        .results-count {
          font-size: 0.8rem;
          color: #B0BAC9;
          font-weight: 400;
          white-space: nowrap;
        }

        /* ── MAIN ── */
        .cats-main {
          max-width: 1100px;
          margin: 36px auto 0;
          padding: 0 24px 72px;
        }

        /* ── GRID VIEW ── */
        .cats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .cat-card {
          background: white;
          border-radius: 16px;
          border: 1.5px solid #E2E9F5;
          overflow: hidden;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          transition: all 0.28s ease;
          position: relative;
        }

        .cat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 56px rgba(11,31,58,0.12);
          border-color: transparent;
        }

        .cat-card-visual {
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .cat-card-blob {
          position: absolute;
          width: 100px; height: 100px;
          border-radius: 50%;
          opacity: 0.25;
          top: -20px; right: -20px;
          transition: transform 0.4s ease;
        }

        .cat-card:hover .cat-card-blob {
          transform: scale(1.4);
        }

        .cat-icon {
          font-size: 3rem;
          position: relative;
          z-index: 1;
          transition: transform 0.3s ease;
        }

        .cat-card:hover .cat-icon {
          transform: scale(1.15);
        }

        .cat-card-body {
          padding: 20px 22px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .cat-card-body h3 {
          font-size: 1rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 6px;
          transition: color 0.2s;
        }

        .cat-card:hover h3 { color: #1A73E8; }

        .cat-card-body p {
          font-size: 0.82rem;
          color: #6B7A8D;
          line-height: 1.6;
          font-weight: 300;
          flex: 1;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .cat-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cat-count-badge {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 100px;
          letter-spacing: 0.02em;
        }

        .cat-arrow {
          width: 28px; height: 28px;
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.85rem;
          transition: all 0.22s;
        }

        .cat-card:hover .cat-arrow {
          transform: translateX(3px);
        }

        /* ── LIST VIEW ── */
        .cats-list {
          background: white;
          border-radius: 16px;
          border: 1.5px solid #E2E9F5;
          overflow: hidden;
        }

        .cats-list-head {
          display: grid;
          grid-template-columns: 1fr 2fr 80px 90px;
          gap: 16px;
          padding: 12px 24px;
          background: #F8FAFF;
          border-bottom: 1px solid #EDF1FA;
        }

        @media (max-width: 640px) {
          .cats-list-head { display: none; }
        }

        .cats-list-head span {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #B0BAC9;
        }

        .cats-list-head span:last-child { text-align: right; }

        .cat-list-row {
          display: grid;
          grid-template-columns: 1fr 2fr 80px 90px;
          gap: 16px;
          padding: 16px 24px;
          border-bottom: 1px solid #F0F4FB;
          align-items: center;
          text-decoration: none;
          transition: background 0.15s;
        }

        .cat-list-row:last-child { border-bottom: none; }
        .cat-list-row:hover { background: #FAFBFF; }

        @media (max-width: 640px) {
          .cat-list-row { grid-template-columns: 1fr 1fr; }
          .cat-list-desc, .cat-list-count-wrap { display: none; }
        }

        .cat-list-name {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cat-list-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .cat-list-name-text {
          font-size: 0.9rem;
          font-weight: 600;
          color: #0B1F3A;
          transition: color 0.18s;
        }

        .cat-list-row:hover .cat-list-name-text { color: #1A73E8; }

        .cat-list-desc {
          font-size: 0.83rem;
          color: #6B7A8D;
          font-weight: 300;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .cat-list-count-wrap {
          display: flex;
          align-items: center;
        }

        .cat-list-btn {
          padding: 8px 16px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.8rem;
          border-radius: 8px;
          white-space: nowrap;
          box-shadow: 0 3px 10px rgba(26,115,232,0.3);
          transition: all 0.2s;
          text-align: right;
          justify-self: end;
          display: inline-block;
        }

        .cat-list-row:hover .cat-list-btn {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(26,115,232,0.4);
        }

        /* ── EMPTY STATE ── */
        .cats-empty {
          text-align: center;
          padding: 64px 24px;
          background: white;
          border-radius: 16px;
          border: 1.5px solid #E2E9F5;
        }

        .cats-empty p {
          font-size: 0.9rem;
          color: #6B7A8D;
          font-weight: 300;
          margin-top: 8px;
        }

        /* ── INFO STRIP ── */
        .cats-info {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 40px;
        }

        @media (max-width: 640px) {
          .cats-info { grid-template-columns: 1fr; }
        }

        .cats-info-card {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 22px;
          display: flex;
          align-items: center;
          gap: 14px;
          transition: all 0.22s;
        }

        .cats-info-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 40px rgba(11,31,58,0.08);
          border-color: transparent;
        }

        .cats-info-icon {
          width: 44px; height: 44px;
          border-radius: 11px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .cats-info-card strong {
          display: block;
          font-size: 0.92rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 3px;
        }

        .cats-info-card p {
          font-size: 0.8rem;
          color: #6B7A8D;
          font-weight: 300;
          line-height: 1.5;
        }

        /* ── CTA ── */
        .cats-cta {
          margin-top: 40px;
          background: #080F1E;
          border-radius: 16px;
          padding: 48px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cats-cta-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 50% 100% at 100% 50%, rgba(10,175,184,0.2) 0%, transparent 60%),
            radial-gradient(ellipse 40% 80% at 0% 50%, rgba(26,115,232,0.2) 0%, transparent 60%);
          pointer-events: none;
        }

        .cats-cta-inner { position: relative; z-index: 1; }

        .cats-cta h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.7rem, 3.5vw, 2.4rem);
          font-weight: 700;
          color: white;
          letter-spacing: -0.02em;
          margin-bottom: 12px;
        }

        .cats-cta p {
          font-size: 0.92rem;
          color: rgba(255,255,255,0.45);
          font-weight: 300;
          max-width: 460px;
          margin: 0 auto 32px;
          line-height: 1.7;
        }

        .cats-cta-btns {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-cta-primary {
          padding: 13px 28px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.92rem;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.22s;
          box-shadow: 0 6px 20px rgba(26,115,232,0.4);
        }

        .btn-cta-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(26,115,232,0.55); }

        .btn-cta-ghost {
          padding: 12px 28px;
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.8);
          font-weight: 500;
          font-size: 0.92rem;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.22s;
          backdrop-filter: blur(8px);
        }

        .btn-cta-ghost:hover { background: rgba(255,255,255,0.14); color: white; }
      `}</style>

      <div className="cats-page">

        {/* ── HERO ── */}
        <section className="cats-hero">
          <div className="cats-hero-bg" />
          <div className="cats-hero-grid" />
          <div className="cats-hero-inner">
            <div className="cats-hero-pill">Catalogue complet</div>
            <h1>Nos <span>catégories</span></h1>
            <p>Trouvez rapidement le produit qu&apos;il vous faut parmi notre selection de {categories.length} categories et {totalProducts}+ references.</p>
            <div className="cats-hero-stats">
              <div className="cats-hero-stat">
                <strong>{categories.length}</strong>
                <span>catégories</span>
              </div>
              <div className="cats-hero-stat">
                <strong>{totalProducts}+</strong>
                <span>produits</span>
              </div>
              <div className="cats-hero-stat">
                <strong>24h</strong>
                <span>livraison</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── TOOLBAR ── */}
        <div className="cats-toolbar">
          <div className="cats-toolbar-inner">
            <div className="search-wrap">
              <svg className="search-icon" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                className="search-input"
                placeholder="Rechercher une catégorie…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>

            <div className="view-toggles">
              <button className={`view-btn ${view === "grid" ? "active" : ""}`} onClick={() => setView("grid")} title="Grille">⊞</button>
              <button className={`view-btn ${view === "list" ? "active" : ""}`} onClick={() => setView("list")} title="Liste">≡</button>
            </div>

            <span className="results-count">{filtered.length} résultat{filtered.length !== 1 ? "s" : ""}</span>
          </div>
        </div>

        {/* ── MAIN ── */}
        <div className="cats-main">

          {filtered.length === 0 ? (
            <div className="cats-empty">
              <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🔍</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#0B1F3A", marginBottom: "6px" }}>Aucune catégorie trouvée</h3>
              <p>Essayez un autre terme de recherche.</p>
            </div>
          ) : view === "grid" ? (
            <div className="cats-grid">
              {filtered.map((cat) => (
                <Link key={cat.id} href={`/products?category=${cat.slug}`} className="cat-card">
                  <div className="cat-card-visual" style={{ background: cat.palette.bg }}>
                    <div className="cat-card-blob" style={{ background: cat.palette.accent }} />
                    <span className="cat-icon">{cat.icon}</span>
                  </div>
                  <div className="cat-card-body">
                    <h3>{cat.name}</h3>
                    <p>{cat.description}</p>
                    <div className="cat-card-footer">
                      <span
                        className="cat-count-badge"
                        style={{ background: cat.palette.bg, color: cat.palette.text }}
                      >
                        {cat.productCount} produits
                      </span>
                      <span
                        className="cat-arrow"
                        style={{ background: cat.palette.bg, color: cat.palette.accent }}
                      >
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="cats-list">
              <div className="cats-list-head">
                <span>Catégorie</span>
                <span>Description</span>
                <span>Produits</span>
                <span style={{ textAlign: "right" }}>Accès</span>
              </div>
              {filtered.map((cat) => (
                <Link key={cat.id} href={`/products?category=${cat.slug}`} className="cat-list-row">
                  <div className="cat-list-name">
                    <div className="cat-list-icon" style={{ background: cat.palette.bg }}>
                      {cat.icon}
                    </div>
                    <span className="cat-list-name-text">{cat.name}</span>
                  </div>
                  <p className="cat-list-desc">{cat.description}</p>
                  <div className="cat-list-count-wrap">
                    <span style={{ fontSize: "0.82rem", fontWeight: 600, color: cat.palette.text, background: cat.palette.bg, padding: "3px 10px", borderRadius: "100px" }}>
                      {cat.productCount}
                    </span>
                  </div>
                  <span className="cat-list-btn">Voir →</span>
                </Link>
              ))}
            </div>
          )}

          {/* Info strip */}
          <div className="cats-info">
            {[
              { icon: "📦", bg: "#EEF4FF", title: `${totalProducts}+ produits`, desc: "Large sélection de références clients et bien-être" },
              { icon: "✅", bg: "#EDFAF3", title: "Qualité garantie", desc: "Tous nos produits sont authentiques, vérifiés et verifies selon des standards stricts" },
              { icon: "🚚", bg: "#FFF4E8", title: "Livraison 24h", desc: "Expédition rapide dans toute la France métropolitaine" },
            ].map((info) => (
              <div key={info.title} className="cats-info-card">
                <div className="cats-info-icon" style={{ background: info.bg }}>{info.icon}</div>
                <div>
                  <strong>{info.title}</strong>
                  <p>{info.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="cats-cta">
            <div className="cats-cta-bg" />
            <div className="cats-cta-inner">
              <h2>Vous ne trouvez pas ce que vous cherchez ?</h2>
              <p>Nos conseillers sont disponibles pour vous guider vers le produit le plus adapté à vos besoins.</p>
              <div className="cats-cta-btns">
                <Link href="/contact" className="btn-cta-primary">💬 Contacter un conseiller</Link>
                <Link href="/faq" className="btn-cta-ghost">Consulter la FAQ</Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
