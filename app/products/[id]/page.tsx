"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  BadgeCheck,
  CircleHelp,
  Leaf,
  Package,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
} from "lucide-react";
import { SUPERMARKET_DEMO_PRODUCTS } from "@/app/lib/supermarket";

type ProductView = {
  id: string;
  slug: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  categorySlug: string;
  sku?: string;
  image?: string | null;
  images: string[];
  description: string;
  longDescription: string;
  manufacturer?: string | null;
  dosage?: string | null;
  form?: string | null;
  activeIngredient?: string | null;
  requiresRx: boolean;
};

function formatMoney(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

async function findProductByIdOrSlug(
  idOrSlug: string,
): Promise<ProductView | null> {
  const fallback = SUPERMARKET_DEMO_PRODUCTS.find((p) => p.id === idOrSlug);
  if (!fallback) {
    return null;
  }

  return {
    id: fallback.id,
    slug: fallback.id,
    name: fallback.name,
    price: fallback.price,
    stock: fallback.stock,
    category: fallback.category,
    categorySlug: fallback.categorySlug,
    sku: `AFR-${fallback.id.toUpperCase()}`,
    image: fallback.image ?? null,
    images: fallback.image ? [fallback.image] : [],
    description: fallback.description,
    longDescription:
      "Ce produit fait partie de notre selection quotidienne. Verifie, accessible et adapte aux besoins de toute la famille.",
    manufacturer: "AfriMarket Selection",
    dosage: null,
    form: null,
    activeIngredient: null,
    requiresRx: false,
  };
}

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const [product, setProduct] = useState<ProductView | null>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await findProductByIdOrSlug(productId);
        setProduct(data);
      } catch (error) {
        console.error("Erreur chargement produit:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleAddToCart = async () => {
    if (!product) return;

    setAdding(true);
    try {
      // Récupérer le panier actuel
      const cartJSON = localStorage.getItem("cart");
      const cart = cartJSON ? JSON.parse(cartJSON) : [];

      // Vérifier si le produit existe déjà
      const existingItem = cart.find((item: any) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }

      // Sauvegarder le panier
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${product.name} ajouté au panier!`);
    } catch (error) {
      console.error("Erreur ajout panier:", error);
      alert("Erreur lors de l'ajout au panier");
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Chargement...</div>;
  }

  if (!product) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Produit non trouvé</h1>
        <Link href="/products">Retour aux produits</Link>
      </div>
    );
  }

  const gallery = product.images.length > 0 ? product.images : [null];

  const highlights = [
    {
      label: "Livraison rapide",
      text: "Expedition en 24h sur les references en stock.",
      Icon: Truck,
    },
    {
      label: "Paiement securise",
      text: "Transactions chiffrees et conformes 3D Secure.",
      Icon: ShieldCheck,
    },
    {
      label: "Qualite controlee",
      text: "Selection rigoureuse et suivi des fournisseurs.",
      Icon: BadgeCheck,
    },
  ];

  return (
    <>
      <style>{`
        .pd-page {
          background: #F5F8FF;
          min-height: 100vh;
          padding: 28px 20px 72px;
        }

        .pd-wrap {
          max-width: 1180px;
          margin: 0 auto;
        }

        .pd-breadcrumb {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 0.82rem;
          color: #6B7A8D;
          margin-bottom: 18px;
        }

        .pd-breadcrumb a {
          text-decoration: none;
          color: #1A73E8;
        }

        .pd-breadcrumb span { color: #95A4B7; }

        .pd-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 24px;
        }

        @media (max-width: 960px) {
          .pd-grid { grid-template-columns: 1fr; }
        }

        .pd-card {
          background: white;
          border: 1px solid #DFE8F7;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 10px 32px rgba(11, 31, 58, 0.06);
        }

        .pd-image-main {
          position: relative;
          height: 420px;
          background: linear-gradient(135deg, #EAF2FF 0%, #E9F8FF 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pd-image-main img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pd-image-empty {
          display: grid;
          gap: 8px;
          justify-items: center;
          color: #6B7A8D;
          font-size: 0.9rem;
        }

        .pd-thumbs {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
          gap: 10px;
          padding: 12px;
          background: #FBFDFF;
          border-top: 1px solid #E6EEF9;
        }

        .pd-thumb {
          height: 64px;
          border-radius: 10px;
          overflow: hidden;
          border: 1px solid #DFE8F7;
          background: #EEF4FF;
        }

        .pd-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pd-info {
          padding: 26px;
        }

        .pd-pills {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

        .pd-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #EFF5FF;
          border: 1px solid #D0DFFF;
          border-radius: 8px;
          padding: 5px 10px;
          font-size: 0.75rem;
          color: #1A73E8;
          font-weight: 500;
        }

        .pd-title {
          font-size: 1.6rem;
          color: #0B1F3A;
          line-height: 1.3;
          margin-bottom: 8px;
        }

        .pd-desc {
          color: #5D7090;
          font-size: 0.92rem;
          line-height: 1.6;
          margin-bottom: 18px;
        }

        .pd-price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .pd-price {
          font-size: 1.8rem;
          font-weight: 700;
          color: #0B1F3A;
        }

        .pd-stock {
          font-size: 0.88rem;
          color: #0D9E6E;
          font-weight: 500;
        }

        .pd-meta {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid #E6EEF9;
        }

        .pd-meta-item strong {
          display: block;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #6B7A8D;
          margin-bottom: 3px;
        }

        .pd-meta-item span {
          color: #1D3557;
          font-size: 0.88rem;
          font-weight: 500;
        }

        .pd-cta {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .pd-btn-primary,
        .pd-btn-secondary {
          border: none;
          border-radius: 12px;
          font-size: 0.88rem;
          font-weight: 600;
          padding: 12px 16px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .pd-btn-primary {
          flex: 1;
          min-width: 180px;
          color: white;
          background: linear-gradient(135deg, #0B1F3A 0%, #1A73E8 100%);
        }

        .pd-btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 24px rgba(26, 115, 232, 0.28);
        }

        .pd-btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .pd-btn-secondary {
          color: #1D3557;
          background: #EFF5FF;
          border: 1px solid #D6E3F8;
        }

        .pd-sections {
          margin-top: 24px;
          display: grid;
          gap: 14px;
        }

        .pd-section {
          background: white;
          border: 1px solid #DFE8F7;
          border-radius: 16px;
          padding: 18px;
        }

        .pd-section h3 {
          font-size: 1rem;
          color: #0B1F3A;
          margin-bottom: 8px;
        }

        .pd-section p {
          color: #5D7090;
          font-size: 0.9rem;
          line-height: 1.7;
        }

        .pd-highlights {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 12px;
        }

        .pd-highlight {
          background: white;
          border: 1px solid #DFE8F7;
          border-radius: 14px;
          padding: 14px;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .pd-highlight svg {
          width: 18px;
          height: 18px;
          color: #1A73E8;
          margin-top: 2px;
        }

        .pd-highlight strong {
          display: block;
          font-size: 0.88rem;
          color: #0B1F3A;
          margin-bottom: 3px;
        }

        .pd-highlight span {
          font-size: 0.8rem;
          color: #5D7090;
          line-height: 1.5;
        }
      `}</style>

      <div className="pd-page">
        <div className="pd-wrap">
          <nav className="pd-breadcrumb" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link>
            <span>/</span>
            <Link href="/products">Produits</Link>
            <span>/</span>
            <Link href={`/products?category=${product.categorySlug}`}>
              {product.category}
            </Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <section className="pd-grid">
            <article className="pd-card">
              <div className="pd-image-main">
                {gallery[0] ? (
                  <img src={gallery[0]} alt={product.name} />
                ) : (
                  <div className="pd-image-empty">
                    <Package size={36} />
                    <span>Image produit indisponible</span>
                  </div>
                )}
              </div>

              {gallery.length > 1 ? (
                <div className="pd-thumbs">
                  {gallery.slice(0, 6).map((image, idx) => (
                    <div key={`${image}-${idx}`} className="pd-thumb">
                      {image ? (
                        <img
                          src={image}
                          alt={`${product.name} vue ${idx + 1}`}
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </article>

            <article className="pd-card pd-info">
              <div className="pd-pills">
                <span className="pd-pill">
                  <Leaf size={14} /> {product.category}
                </span>
                {product.requiresRx ? (
                  <span className="pd-pill">
                    <CircleHelp size={14} /> Ordonnance requise
                  </span>
                ) : (
                  <span className="pd-pill">
                    <Sparkles size={14} /> Vente libre
                  </span>
                )}
                {product.sku ? (
                  <span className="pd-pill">SKU: {product.sku}</span>
                ) : null}
              </div>

              <h1 className="pd-title">{product.name}</h1>
              <p className="pd-desc">{product.description}</p>

              <div className="pd-price-row">
                <div>
                  <p className="pd-price">{formatMoney(product.price)}</p>
                </div>
                <p className="pd-stock">{product.stock} en stock</p>
              </div>

              <div className="pd-meta">
                <div className="pd-meta-item">
                  <strong>Marque</strong>
                  <span>{product.manufacturer ?? "AfriMarket"}</span>
                </div>
                <div className="pd-meta-item">
                  <strong>Forme</strong>
                  <span>{product.form ?? "Standard"}</span>
                </div>
                <div className="pd-meta-item">
                  <strong>Dosage</strong>
                  <span>{product.dosage ?? "Non specifie"}</span>
                </div>
                <div className="pd-meta-item">
                  <strong>Actif principal</strong>
                  <span>{product.activeIngredient ?? "Non specifie"}</span>
                </div>
              </div>

              <div className="pd-cta">
                <button
                  className="pd-btn-primary"
                  type="button"
                  onClick={handleAddToCart}
                  disabled={adding || product.stock === 0}
                >
                  <ShoppingCart size={16} />
                  {adding
                    ? "Ajout en cours..."
                    : product.stock === 0
                      ? "Rupture"
                      : "Ajouter au panier"}
                </button>
                <Link href="/checkout" className="pd-btn-secondary">
                  Commander maintenant
                </Link>
              </div>

              <div className="pd-highlights">
                {highlights.map((item) => (
                  <div key={item.label} className="pd-highlight">
                    <item.Icon />
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="pd-sections">
            <article className="pd-section">
              <h3>Description detaillee</h3>
              <p>{product.longDescription}</p>
            </article>

            <article className="pd-section">
              <h3>Conseil d&apos;utilisation</h3>
              <p>
                Lire la notice avant utilisation. Respecter les doses indiquees
                et demander conseil a un professionnel en cas de doute.
              </p>
            </article>
          </section>
        </div>
      </div>
    </>
  );
}
