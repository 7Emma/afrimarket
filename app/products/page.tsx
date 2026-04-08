"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Grid3X3, Package } from "lucide-react";
import {
  SUPERMARKET_CATEGORIES,
  SUPERMARKET_DEMO_PRODUCTS,
} from "@/app/lib/supermarket";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  categorySlug?: string;
  stock: number;
  image?: string;
  badge?: string;
  rating?: number;
}

type ApiProduct = {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  stock: number;
  image?: string | null;
  badge?: string | null;
  rating?: number | null;
  category?: { name: string; slug: string } | string | null;
  categorySlug?: string;
};

const CATEGORIES = [
  { key: "all", label: "Tous les produits", icon: Grid3X3 },
  ...SUPERMARKET_CATEGORIES.map((c) => ({
    key: c.slug,
    label: c.name,
    icon: Package,
  })),
];

const SORT_OPTIONS = [
  { value: "recent", label: "Plus récents" },
  { value: "price_asc", label: "Prix croissant" },
  { value: "price_desc", label: "Prix décroissant" },
  { value: "popular", label: "Populaires" },
];

// Placeholder products for empty state / loading skeleton count
const SKELETON_COUNT = 6;

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [maxPrice, setMaxPrice] = useState(100);
  const [search, setSearch] = useState("");
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const current = new URLSearchParams(window.location.search).get("category");
    if (current && CATEGORIES.some((c) => c.key === current)) {
      setSelectedCategory(current);
    }
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) {
          setProducts(SUPERMARKET_DEMO_PRODUCTS);
          return;
        }

        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) {
          setProducts(SUPERMARKET_DEMO_PRODUCTS);
          return;
        }

        const normalized: Product[] = (data as ApiProduct[]).map((item) => {
          const categoryObj =
            item.category && typeof item.category === "object"
              ? item.category
              : null;
          const categoryName =
            typeof item.category === "string"
              ? item.category
              : categoryObj?.name ?? "Sans categorie";
          const categorySlug =
            item.categorySlug ??
            categoryObj?.slug ??
            SUPERMARKET_CATEGORIES.find((c) => c.name === categoryName)?.slug;

          return {
            id: item.id,
            name: item.name,
            description: item.description ?? "",
            price: Number(item.price ?? 0),
            stock: Number(item.stock ?? 0),
            image: item.image ?? undefined,
            badge: item.badge ?? undefined,
            rating: item.rating ?? undefined,
            category: categoryName,
            categorySlug,
          };
        });

        setProducts(normalized);
      } catch (error) {
        console.error("Erreur:", error);
        setProducts(SUPERMARKET_DEMO_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAdd = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1400);
  };

  let filtered =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.categorySlug === selectedCategory);

  if (search.trim()) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description?.toLowerCase().includes(search.toLowerCase()),
    );
  }

  filtered = filtered.filter((p) => p.price <= maxPrice);

  if (sortBy === "price_asc")
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price_desc")
    filtered = [...filtered].sort((a, b) => b.price - a.price);

  const categoryLabel =
    CATEGORIES.find((c) => c.key === selectedCategory)?.label ?? "Tous";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; }

        .pp-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          min-height: 100vh;
        }

        /* ── HERO ── */
        .pp-hero {
          background: #080F1E;
          position: relative;
          overflow: hidden;
          padding: 56px 24px 60px;
        }

        .pp-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 55% 80% at 85% 30%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 10% 70%, rgba(10,175,184,0.2) 0%, transparent 60%);
          pointer-events: none;
        }

        .pp-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .pp-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px; margin: 0 auto;
        }

        .pp-breadcrumb {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          color: rgba(255,255,255,0.35);
          margin-bottom: 16px;
        }

        .pp-breadcrumb a {
          color: rgba(255,255,255,0.35);
          text-decoration: none;
          transition: color 0.18s;
        }

        .pp-breadcrumb a:hover { color: rgba(255,255,255,0.7); }
        .pp-breadcrumb span { color: rgba(255,255,255,0.55); }

        .pp-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: white;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }

        .pp-hero p {
          color: rgba(255,255,255,0.48);
          font-size: 0.92rem;
          font-weight: 300;
          max-width: 480px;
        }

        /* Search bar in hero */
        .pp-hero-search {
          margin-top: 28px;
          max-width: 480px;
          position: relative;
        }

        .pp-hero-search svg {
          position: absolute;
          left: 14px; top: 50%;
          transform: translateY(-50%);
          color: rgba(255,255,255,0.35);
          pointer-events: none;
        }

        .pp-hero-search input {
          width: 100%;
          padding: 12px 16px 12px 42px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 10px;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          outline: none;
          transition: all 0.2s;
          backdrop-filter: blur(10px);
        }

        .pp-hero-search input::placeholder { color: rgba(255,255,255,0.3); }

        .pp-hero-search input:focus {
          background: rgba(255,255,255,0.12);
          border-color: rgba(26,115,232,0.6);
          box-shadow: 0 0 0 3px rgba(26,115,232,0.15);
        }

        /* ── LAYOUT ── */
        .pp-body {
          max-width: 1100px;
          margin: 0 auto;
          padding: 40px 24px;
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 28px;
          align-items: start;
        }

        @media (max-width: 800px) {
          .pp-body { grid-template-columns: 1fr; }
          .pp-sidebar { display: none; }
        }

        /* ── SIDEBAR ── */
        .pp-sidebar {
          position: sticky;
          top: 84px;
          background: white;
          border: 1px solid #E2E9F5;
          border-radius: 16px;
          overflow: hidden;
        }

        .pp-sidebar-section {
          padding: 20px;
          border-bottom: 1px solid #E2E9F5;
        }

        .pp-sidebar-section:last-child { border-bottom: none; }

        .pp-sidebar-title {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #9BAAB8;
          margin-bottom: 14px;
        }

        .cat-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border-radius: 9px;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.87rem;
          font-weight: 400;
          transition: all 0.18s;
          text-align: left;
          background: transparent;
          color: #6B7A8D;
          margin-bottom: 2px;
        }

        .cat-btn:hover {
          background: #F5F8FF;
          color: #0B1F3A;
        }

        .cat-btn.active {
          background: linear-gradient(135deg, rgba(26,115,232,0.1), rgba(10,175,184,0.08));
          color: #1A73E8;
          font-weight: 600;
        }

        .cat-btn-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .cat-btn-icon svg {
          width: 16px;
          height: 16px;
        }

        .price-range-wrap { padding-top: 4px; }

        .price-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: #9BAAB8;
          margin-bottom: 10px;
        }

        .price-labels strong {
          color: #0B1F3A;
          font-weight: 600;
        }

        input[type="range"] {
          width: 100%;
          accent-color: #1A73E8;
          cursor: pointer;
        }

        /* ── MAIN ── */
        .pp-main {}

        .pp-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .pp-count {
          font-size: 0.85rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .pp-count strong {
          color: #0B1F3A;
          font-weight: 600;
        }

        .pp-sort {
          padding: 9px 14px;
          background: white;
          border: 1px solid #E2E9F5;
          border-radius: 9px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          color: #0B1F3A;
          outline: none;
          cursor: pointer;
          transition: border-color 0.18s;
        }

        .pp-sort:focus { border-color: #1A73E8; }

        /* ── GRID ── */
        .pp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
          gap: 18px;
        }

        /* ── PRODUCT CARD ── */
        .prod-card {
          background: white;
          border: 1px solid #E2E9F5;
          border-radius: 14px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.28s ease;
          text-decoration: none;
        }

        .prod-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(11,31,58,0.11);
          border-color: transparent;
        }

        .prod-img {
          height: 150px;
          background: linear-gradient(135deg, #EEF4FF, #E4F5FB);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .prod-img img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }

        .prod-card:hover .prod-img img {
          transform: scale(1.04);
        }

        .prod-img-placeholder {
          width: 42px;
          height: 42px;
          opacity: 0.4;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .prod-img-placeholder svg {
          width: 42px;
          height: 42px;
        }

        .prod-badge {
          position: absolute;
          top: 10px; left: 10px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 100px;
          background: #0B1F3A;
          color: white;
        }

        .prod-badge.out { background: #E53935; }

        .prod-body {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .prod-cat {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: #1A73E8;
        }

        .prod-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: #0B1F3A;
          line-height: 1.35;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .prod-desc {
          font-size: 0.79rem;
          color: #9BAAB8;
          font-weight: 300;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        .prod-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 10px;
        }

        .prod-price {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: #0B1F3A;
        }

        .prod-price sup {
          font-size: 0.7rem;
          vertical-align: super;
        }

        .btn-add {
          padding: 7px 14px;
          background: #0B1F3A;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .btn-add:hover {
          background: #1A73E8;
          transform: scale(1.04);
        }

        .btn-add.added {
          background: #0D9E6E;
        }

        .out-of-stock {
          font-size: 0.78rem;
          font-weight: 600;
          color: #E53935;
          padding: 7px 0;
        }

        /* ── SKELETON ── */
        .skeleton {
          background: white;
          border: 1px solid #E2E9F5;
          border-radius: 14px;
          overflow: hidden;
        }

        .skeleton-img {
          height: 150px;
          background: linear-gradient(90deg, #F0F4FA 25%, #E2E9F5 50%, #F0F4FA 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
        }

        .skeleton-body { padding: 16px; display: flex; flex-direction: column; gap: 10px; }

        .skeleton-line {
          border-radius: 6px;
          background: linear-gradient(90deg, #F0F4FA 25%, #E2E9F5 50%, #F0F4FA 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* ── EMPTY ── */
        .pp-empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 64px 24px;
        }

        .pp-empty-icon { font-size: 3rem; margin-bottom: 16px; }

        .pp-empty h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          color: #0B1F3A;
          margin-bottom: 8px;
        }

        .pp-empty p { font-size: 0.88rem; color: #9BAAB8; font-weight: 300; }
      `}</style>

      <div className="pp-page">
        {/* ── HERO ── */}
        <section className="pp-hero">
          <div className="pp-hero-bg" />
          <div className="pp-hero-grid" />
          <div className="pp-hero-inner">
            <nav className="pp-breadcrumb">
              <Link href="/">Accueil</Link>
              <span>›</span>
              <span style={{ color: "rgba(255,255,255,0.6)" }}>Produits</span>
            </nav>
            <h1>Nos Produits</h1>
            <p>
              Découvrez notre large gamme de produits clients et de
              bien-être
            </p>
            <div className="pp-hero-search">
              <svg
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Rechercher un produit…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* ── BODY ── */}
        <div className="pp-body">
          {/* ── SIDEBAR ── */}
          <aside className="pp-sidebar">
            <div className="pp-sidebar-section">
              <p className="pp-sidebar-title">Catégories</p>
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  className={`cat-btn ${selectedCategory === c.key ? "active" : ""}`}
                  onClick={() => setSelectedCategory(c.key)}
                >
                  <span className="cat-btn-icon">
                    <c.icon />
                  </span>
                  {c.label}
                </button>
              ))}
            </div>

            <div className="pp-sidebar-section">
              <p className="pp-sidebar-title">Prix maximum</p>
              <div className="price-range-wrap">
                <div className="price-labels">
                  <span>0 €</span>
                  <span>
                    Max : <strong>{maxPrice} €</strong>
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>
            </div>
          </aside>

          {/* ── MAIN ── */}
          <main className="pp-main">
            {!loading && (
              <div className="pp-toolbar">
                <p className="pp-count">
                  <strong>{filtered.length}</strong> produit
                  {filtered.length !== 1 ? "s" : ""} — {categoryLabel}
                </p>
                <select
                  className="pp-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="pp-grid">
              {loading ? (
                Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                  <div key={i} className="skeleton">
                    <div className="skeleton-img" />
                    <div className="skeleton-body">
                      <div
                        className="skeleton-line"
                        style={{ height: 10, width: "40%" }}
                      />
                      <div
                        className="skeleton-line"
                        style={{ height: 14, width: "90%" }}
                      />
                      <div
                        className="skeleton-line"
                        style={{ height: 10, width: "70%" }}
                      />
                      <div
                        className="skeleton-line"
                        style={{ height: 10, width: "55%" }}
                      />
                    </div>
                  </div>
                ))
              ) : filtered.length === 0 ? (
                <div className="pp-empty">
                  <div className="pp-empty-icon">🔍</div>
                  <h3>Aucun produit trouvé</h3>
                  <p>Essayez une autre catégorie ou modifiez vos filtres.</p>
                </div>
              ) : (
                filtered.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="prod-card"
                  >
                    <div className="prod-img">
                      {product.image ? (
                        <img src={product.image} alt={product.name} />
                      ) : (
                        <span className="prod-img-placeholder">
                          <Package />
                        </span>
                      )}
                      {product.badge && (
                        <span className="prod-badge">{product.badge}</span>
                      )}
                      {product.stock === 0 && (
                        <span className="prod-badge out">Rupture</span>
                      )}
                    </div>
                    <div className="prod-body">
                      <span className="prod-cat">{product.category}</span>
                      <h3 className="prod-name">{product.name}</h3>
                      <p className="prod-desc">{product.description}</p>
                      <div className="prod-footer">
                        <div className="prod-price">
                          <sup>€</sup>
                          {product.price.toFixed(2)}
                        </div>
                        {product.stock > 0 ? (
                          <button
                            className={`btn-add ${addedId === product.id ? "added" : ""}`}
                            onClick={(e) => handleAdd(e, product.id)}
                          >
                            {addedId === product.id ? "✓ Ajouté" : "+ Ajouter"}
                          </button>
                        ) : (
                          <span className="out-of-stock">Rupture de stock</span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
