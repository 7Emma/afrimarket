import Link from "next/link";
import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { BadgeCheck, Box, Fish, HeartPulse, Lock, MessageCircle, Moon, Package, Pill, Truck, Undo2, UserCheck } from "lucide-react";
import { getPrismaClient } from "@/app/lib/db";

type HomeProduct = {
  id: string;
  slug?: string;
  name: string;
  desc: string;
  price: number;
  badge: string | null;
  icon: LucideIcon;
  image?: string | null;
};

const fallbackProducts: HomeProduct[] = [
  {
    id: "demo-1",
    name: "Vitamines C 1000mg",
    desc: "Immunité & vitalité quotidienne",
    price: 15.99,
    badge: "Bestseller",
    icon: Pill,
  },
  {
    id: "demo-2",
    name: "Magnésium Marin",
    desc: "Anti-stress & récupération musculaire",
    price: 19.9,
    badge: "Nouveau",
    icon: HeartPulse,
  },
  {
    id: "demo-3",
    name: "Mélatonine 1.9mg",
    desc: "Sommeil naturel & profond",
    price: 12.5,
    badge: null,
    icon: Moon,
  },
  {
    id: "demo-4",
    name: "Oméga-3 Premium",
    desc: "Cœur, cerveau & articulations",
    price: 24.9,
    badge: "Top vente",
    icon: Fish,
  },
];

const features = [
  {
    icon: Truck,
    title: "Livraison express",
    desc: "En 24–48h dans toute la France, offerte dès 49€",
    color: "#E8F4FD",
    accent: "#1A73E8",
  },
  {
    icon: Lock,
    title: "100% Sécurisé",
    desc: "Paiement chiffré Stripe, données protégées RGPD",
    color: "#E8FDF4",
    accent: "#0D9E6E",
  },
  {
    icon: UserCheck,
    title: "Experts qualifiés",
    desc: "Conseil professionnel disponible 7j/7, 24h/24",
    color: "#FDF4E8",
    accent: "#E8790D",
  },
];

const trustItems = [
  { Icon: BadgeCheck, label: "Supermarche qualité vérifiée" },
  { Icon: Lock, label: "Paiement 3D Secure" },
  { Icon: Box, label: "Emballage discret" },
  { Icon: Undo2, label: "Retours sous 30 jours" },
  { Icon: Package, label: "Basé en France" },
];

export default async function Home() {
  const prisma = getPrismaClient();
  let products: HomeProduct[] = fallbackProducts;
  let productCount = 2500;

  if (prisma) {
    try {
      const [count, dbProducts] = await Promise.all([
        prisma.product.count(),
        prisma.product.findMany({
          orderBy: { createdAt: "desc" },
          take: 4,
          select: {
            id: true,
            slug: true,
            name: true,
            description: true,
            price: true,
            image: true,
          },
        }),
      ]);

      productCount = count;

      if (dbProducts.length > 0) {
        const fallbackIcons: LucideIcon[] = [Pill, HeartPulse, Moon, Fish];
        products = dbProducts.map((item, index) => ({
          id: item.id,
          slug: item.slug,
          name: item.name,
          desc: item.description ?? "Produit de qualite selectionne pour vous.",
          price: item.price,
          badge: index === 0 ? "Nouveau" : null,
          icon: fallbackIcons[index % fallbackIcons.length],
          image: item.image,
        }));
      }
    } catch {
      // Keep fallback content when database is unavailable.
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        :root {
          --navy: #0B1F3A;
          --blue: #1A73E8;
          --teal: #0AAFB8;
          --light: #F5F8FF;
          --white: #FFFFFF;
          --gray: #6B7A8D;
          --border: #E2E9F5;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--light);
          color: var(--navy);
        }

        .afrimarket-page {
          font-family: 'DM Sans', sans-serif;
        }

        /* ── HERO ── */
        .hero {
          position: relative;
          background: var(--navy);
          overflow: hidden;
          padding: 100px 24px 120px;
        }

        .hero-bg-blob {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(26,115,232,0.35) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 15% 80%, rgba(10,175,184,0.25) 0%, transparent 55%);
          pointer-events: none;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .hero-inner {
          position: relative;
          max-width: 820px;
          margin: 0 auto;
          text-align: center;
          z-index: 1;
        }

        .hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(26,115,232,0.18);
          border: 1px solid rgba(26,115,232,0.35);
          color: #7DBFFF;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 28px;
        }

        .hero-pill::before {
          content: '';
          width: 7px; height: 7px;
          background: #4FC3F7;
          border-radius: 50%;
          box-shadow: 0 0 8px #4FC3F7;
        }

        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.8rem, 6vw, 4.5rem);
          font-weight: 700;
          line-height: 1.1;
          color: var(--white);
          margin-bottom: 20px;
          letter-spacing: -0.02em;
        }

        .hero h1 span {
          background: linear-gradient(135deg, #4FC3F7, #0AAFB8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero p {
          font-size: 1.15rem;
          color: rgba(255,255,255,0.65);
          line-height: 1.7;
          max-width: 520px;
          margin: 0 auto 40px;
          font-weight: 300;
        }

        .hero-ctas {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary-hero {
          padding: 14px 32px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.95rem;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.25s;
          box-shadow: 0 8px 24px rgba(26,115,232,0.4);
          letter-spacing: 0.01em;
        }

        .btn-primary-hero:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(26,115,232,0.55);
        }

        .btn-ghost-hero {
          padding: 13px 32px;
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.85);
          font-weight: 500;
          font-size: 0.95rem;
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.25s;
          backdrop-filter: blur(10px);
        }

        .btn-ghost-hero:hover {
          background: rgba(255,255,255,0.14);
          color: white;
          transform: translateY(-2px);
        }

        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin-top: 64px;
          padding-top: 40px;
          border-top: 1px solid rgba(255,255,255,0.1);
          flex-wrap: wrap;
        }

        .hero-stat {
          text-align: center;
        }

        .hero-stat strong {
          display: block;
          font-size: 2rem;
          font-weight: 700;
          font-family: 'Playfair Display', serif;
          color: white;
        }

        .hero-stat span {
          font-size: 0.82rem;
          color: rgba(255,255,255,0.45);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 500;
        }

        /* ── FEATURES ── */
        .features {
          padding: 80px 24px;
          background: white;
        }

        .section-label {
          text-align: center;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--blue);
          margin-bottom: 12px;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 700;
          text-align: center;
          color: var(--navy);
          margin-bottom: 56px;
          letter-spacing: -0.02em;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .feature-card {
          padding: 36px 28px;
          border-radius: 16px;
          border: 1px solid var(--border);
          transition: all 0.28s ease;
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--card-accent), transparent);
          opacity: 0;
          transition: opacity 0.28s;
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(11,31,58,0.1);
          border-color: transparent;
        }

        .feature-card:hover::before {
          opacity: 1;
        }

        .feature-icon-wrap {
          width: 56px; height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.6rem;
          margin-bottom: 20px;
        }

        .feature-card h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--navy);
          margin-bottom: 8px;
        }

        .feature-card p {
          font-size: 0.88rem;
          color: var(--gray);
          line-height: 1.65;
          font-weight: 300;
        }

        /* ── PRODUCTS ── */
        .products {
          padding: 80px 24px;
          background: var(--light);
        }

        .products-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          max-width: 1100px;
          margin: 0 auto 40px;
          gap: 16px;
          flex-wrap: wrap;
        }

        .products-header-left .section-label,
        .products-header-left .section-title {
          text-align: left;
          margin-bottom: 0;
        }

        .view-all-link {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--blue);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
          transition: gap 0.2s;
        }

        .view-all-link:hover {
          gap: 10px;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .product-card {
          background: white;
          border-radius: 16px;
          border: 1px solid var(--border);
          overflow: hidden;
          transition: all 0.28s ease;
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 56px rgba(11,31,58,0.12);
          border-color: transparent;
        }

        .product-image {
          height: 160px;
          background: linear-gradient(135deg, #EEF4FF, #E4F5FB);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3.5rem;
          position: relative;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .product-badge {
          position: absolute;
          top: 12px; right: 12px;
          background: var(--navy);
          color: white;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 100px;
        }

        .product-badge.green {
          background: #0D9E6E;
        }

        .product-badge.orange {
          background: #E8790D;
        }

        .product-body {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .product-body h3 {
          font-weight: 600;
          font-size: 0.97rem;
          color: var(--navy);
          margin-bottom: 4px;
        }

        .product-body p {
          font-size: 0.82rem;
          color: var(--gray);
          font-weight: 300;
          margin-bottom: 16px;
          flex: 1;
        }

        .product-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }

        .product-price {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--navy);
        }

        .product-price sup {
          font-size: 0.75rem;
          vertical-align: super;
        }

        .btn-add {
          padding: 9px 18px;
          background: var(--navy);
          color: white;
          font-weight: 600;
          font-size: 0.82rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.02em;
        }

        .btn-add:hover {
          background: var(--blue);
          transform: scale(1.03);
        }

        /* ── TRUST BAND ── */
        .trust-band {
          background: white;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 24px;
        }

        .trust-band-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.88rem;
          color: var(--gray);
          font-weight: 400;
        }

        .trust-item span:first-child {
          font-size: 1.1rem;
        }

        .trust-item svg {
          width: 16px;
          height: 16px;
          opacity: 0.85;
        }

        /* ── CTA ── */
        .cta {
          padding: 80px 24px;
          background: var(--navy);
          position: relative;
          overflow: hidden;
        }

        .cta-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 50% 100% at 100% 50%, rgba(10,175,184,0.2) 0%, transparent 60%),
            radial-gradient(ellipse 40% 80% at 0% 50%, rgba(26,115,232,0.2) 0%, transparent 60%);
          pointer-events: none;
        }

        .cta-inner {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
        }

        .cta h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.9rem, 4vw, 2.8rem);
          font-weight: 700;
          color: white;
          line-height: 1.2;
          margin-bottom: 16px;
          letter-spacing: -0.02em;
        }

        .cta p {
          color: rgba(255,255,255,0.55);
          font-size: 1rem;
          margin-bottom: 36px;
          font-weight: 300;
        }

        .btn-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 36px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.97rem;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.25s;
          box-shadow: 0 8px 28px rgba(26,115,232,0.45);
        }

        .btn-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 40px rgba(26,115,232,0.6);
        }

        .feature-icon-wrap svg {
          width: 22px;
          height: 22px;
        }

        .product-image svg {
          width: 44px;
          height: 44px;
          color: #6B7A8D;
        }

        .btn-cta svg {
          width: 16px;
          height: 16px;
        }
      `}</style>

      <div className="afrimarket-page">

        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-bg-blob" />
          <div className="hero-grid" />
          <div className="hero-inner">
            <h1>
              Votre santé,<br />
              <span>notre priorité</span>
            </h1>
            <p>
              Produits, epicerie et compléments alimentaires livrés en 24h avec le conseil d&apos;un conseiller diplômé.
            </p>
            <div className="hero-ctas">
              <Link href="/products" className="btn-primary-hero">
                Découvrir nos produits
              </Link>
              <Link href="/about" className="btn-ghost-hero">
                En savoir plus →
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>50 000+</strong>
                <span>clients satisfaits</span>
              </div>
              <div className="hero-stat">
                <strong>{productCount.toLocaleString("fr-FR")}+</strong>
                <span>produits référencés</span>
              </div>
              <div className="hero-stat">
                <strong>24h</strong>
                <span>délai de livraison</span>
              </div>
              <div className="hero-stat">
                <strong>4.9★</strong>
                <span>note moyenne</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── TRUST BAND ── */}
        <div className="trust-band">
          <div className="trust-band-inner">
            {trustItems.map((item) => (
              <div key={item.label} className="trust-item">
                <item.Icon />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── FEATURES ── */}
        <section className="features">
          <p className="section-label">Pourquoi nous choisir</p>
          <h2 className="section-title">Une supermarche au service de votre bien-être</h2>
          <div className="features-grid">
            {features.map((f) => (
                <div
                  key={f.title}
                  className="feature-card"
                  style={
                    {
                      background: f.color,
                      "--card-accent": f.accent,
                    } as CSSProperties
                  }
                >
                <div
                  className="feature-icon-wrap"
                  style={{ background: "rgba(255,255,255,0.7)" }}
                >
                  <f.icon />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── PRODUCTS ── */}
        <section className="products">
          <div className="products-header">
            <div className="products-header-left">
              <p className="section-label">Sélection du moment</p>
              <h2 className="section-title">Produits populaires</h2>
            </div>
            <Link href="/products" className="view-all-link">
              Tout voir →
            </Link>
          </div>

          <div className="products-grid">
            {products.map((p) => (
              <div key={p.id} className="product-card">
                <div className="product-image">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={p.name} loading="lazy" />
                  ) : (
                    <p.icon />
                  )}
                  {p.badge && (
                    <span
                      className={`product-badge ${
                        p.badge === "Nouveau"
                          ? "green"
                          : p.badge === "Top vente"
                          ? "orange"
                          : ""
                      }`}
                    >
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="product-body">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <div className="product-footer">
                    <div className="product-price">
                      <sup>€</sup>{p.price.toFixed(2)}
                    </div>
                    <Link href={`/products/${p.slug ?? p.id}`} className="btn-add">
                      Voir
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta">
          <div className="cta-bg" />
          <div className="cta-inner">
            <h2>Besoin d&apos;un conseil client ?</h2>
            <p>
              Nos conseillers diplômés répondent à toutes vos questions — gratuitement, sans rendez-vous.
            </p>
            <Link href="/contact" className="btn-cta">
              <MessageCircle />
              Parler à un conseiller
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
