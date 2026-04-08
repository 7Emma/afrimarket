"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Check,
  Lock,
  Package,
  PartyPopper,
  ShoppingCart,
  Trash2,
} from "lucide-react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

const FREE_SHIPPING_THRESHOLD = 49;
const SHIPPING_COST = 4.99;

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  // Charger le panier depuis localStorage
  useEffect(() => {
    try {
      const cartJSON = localStorage.getItem("cart");
      if (cartJSON) {
        const parsed = JSON.parse(cartJSON);
        setCartItems(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error("Erreur chargement panier:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Sauvegarder le panier dans localStorage à chaque changement
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems, loading]);

  const updateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const applyCoupon = () => {
    if (coupon.toLowerCase() === "afri10") {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponError("Code invalide ou expiré.");
      setCouponApplied(false);
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal - discount + shipping;
  const progressPct = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .cart-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        /* ── HERO ── */
        .cart-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 56px 24px 68px;
        }

        .cart-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 50% 80% at 90% 20%, rgba(26,115,232,0.28) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 5% 85%, rgba(10,175,184,0.18) 0%, transparent 55%);
          pointer-events: none;
        }

        .cart-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .cart-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .cart-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.9rem, 4vw, 2.8rem);
          font-weight: 700;
          color: white;
          letter-spacing: -0.02em;
          margin-bottom: 4px;
        }

        .cart-hero-sub {
          color: rgba(255,255,255,0.4);
          font-size: 0.88rem;
          font-weight: 300;
        }

        .cart-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(26,115,232,0.15);
          border: 1px solid rgba(26,115,232,0.3);
          color: #7DBFFF;
          font-size: 0.82rem;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 100px;
        }

        /* ── LAYOUT ── */
        .cart-layout {
          max-width: 1100px;
          margin: 0 auto;
          padding: 36px 24px 72px;
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 28px;
          align-items: start;
        }

        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr; }
        }

        /* ── SHIPPING PROGRESS ── */
        .shipping-progress {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 18px 24px;
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .shipping-progress-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .shipping-progress-header span {
          font-size: 0.84rem;
          font-weight: 400;
          color: #6B7A8D;
        }

        .shipping-progress-header span strong {
          color: #0D9E6E;
          font-weight: 600;
        }

        .shipping-bar-track {
          width: 100%;
          height: 6px;
          background: #E2E9F5;
          border-radius: 100px;
          overflow: hidden;
        }

        .shipping-bar-fill {
          height: 100%;
          border-radius: 100px;
          background: linear-gradient(90deg, #1A73E8, #0AAFB8);
          transition: width 0.5s ease;
        }

        .shipping-free-msg {
          font-size: 0.82rem;
          color: #0D9E6E;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* ── CART TABLE ── */
        .cart-card {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          overflow: hidden;
        }

        .cart-table-head {
          display: grid;
          grid-template-columns: 1fr 120px 100px;
          gap: 16px;
          padding: 14px 24px;
          background: #F8FAFF;
          border-bottom: 1px solid #EDF1FA;
        }

        @media (max-width: 540px) {
          .cart-table-head { display: none; }
        }

        .cart-table-head span {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #B0BAC9;
        }

        .cart-table-head span:last-child { text-align: right; }

        .cart-item {
          display: grid;
          grid-template-columns: 1fr 120px 100px;
          gap: 16px;
          padding: 20px 24px;
          border-bottom: 1px solid #F0F4FB;
          align-items: center;
          transition: background 0.15s;
        }

        .cart-item:last-child { border-bottom: none; }
        .cart-item:hover { background: #FAFBFF; }

        @media (max-width: 540px) {
          .cart-item { grid-template-columns: 1fr; gap: 12px; }
        }

        .cart-item-product {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .cart-item-img {
          width: 64px; height: 64px;
          background: linear-gradient(135deg, #EEF4FF, #E4F5FB);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.8rem;
          flex-shrink: 0;
          border: 1px solid #E2E9F5;
        }

        .cart-item-info h3 {
          font-size: 0.92rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 3px;
        }

        .cart-item-info .category {
          font-size: 0.77rem;
          color: #B0BAC9;
          font-weight: 400;
          margin-bottom: 6px;
        }

        .cart-item-info .unit-price {
          font-size: 0.82rem;
          color: #1A73E8;
          font-weight: 500;
        }

        .btn-remove {
          background: none;
          border: none;
          font-size: 0.75rem;
          color: #EF5350;
          cursor: pointer;
          padding: 0;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          margin-top: 6px;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: opacity 0.2s;
        }

        .btn-remove:hover { opacity: 0.7; }

        /* Qty stepper */
        .qty-stepper {
          display: flex;
          align-items: center;
          background: #F5F8FF;
          border: 1.5px solid #E2E9F5;
          border-radius: 9px;
          overflow: hidden;
          width: fit-content;
        }

        .qty-btn {
          width: 32px; height: 32px;
          background: none;
          border: none;
          font-size: 1.1rem;
          color: #6B7A8D;
          cursor: pointer;
          transition: all 0.18s;
          display: flex; align-items: center; justify-content: center;
          font-family: 'DM Sans', sans-serif;
        }

        .qty-btn:hover {
          background: #EEF4FF;
          color: #1A73E8;
        }

        .qty-value {
          min-width: 32px;
          text-align: center;
          font-size: 0.88rem;
          font-weight: 600;
          color: #0B1F3A;
        }

        .cart-item-total {
          text-align: right;
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #0B1F3A;
        }

        /* Cart footer */
        .cart-footer {
          padding: 16px 24px;
          background: #F8FAFF;
          border-top: 1px solid #EDF1FA;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .btn-continue {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 500;
          color: #1A73E8;
          text-decoration: none;
          transition: gap 0.2s;
        }

        .btn-continue:hover { gap: 10px; }

        .btn-clear {
          background: none;
          border: none;
          font-size: 0.82rem;
          color: #EF5350;
          font-weight: 500;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: opacity 0.2s;
        }

        .btn-clear:hover { opacity: 0.7; }

        /* Empty state */
        .cart-empty {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 72px 24px;
          text-align: center;
        }

        .cart-empty-icon {
          font-size: 3.5rem;
          margin-bottom: 16px;
          opacity: 0.4;
        }

        .cart-empty h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 8px;
        }

        .cart-empty p {
          font-size: 0.88rem;
          color: #6B7A8D;
          font-weight: 300;
          margin-bottom: 28px;
        }

        .btn-shop {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 28px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.92rem;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.22s;
          box-shadow: 0 6px 20px rgba(26,115,232,0.3);
        }

        .btn-shop:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(26,115,232,0.45);
        }

        /* ── ORDER SUMMARY ── */
        .order-summary {
          position: sticky;
          top: 84px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .summary-card {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 24px;
        }

        .summary-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.15rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 20px;
          letter-spacing: -0.01em;
        }

        .summary-rows {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin-bottom: 16px;
        }

        .summary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.87rem;
        }

        .summary-row .label { color: #6B7A8D; font-weight: 300; }
        .summary-row .value { font-weight: 500; color: #0B1F3A; }
        .summary-row .value.green { color: #0D9E6E; font-weight: 600; }
        .summary-row .value.discount { color: #E8790D; font-weight: 600; }

        .summary-divider {
          height: 1px;
          background: #F0F4FB;
          margin: 4px 0 16px;
        }

        .summary-total {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .summary-total .total-label {
          font-size: 0.92rem;
          font-weight: 600;
          color: #0B1F3A;
        }

        .summary-total .total-value {
          font-family: 'Playfair Display', serif;
          font-size: 1.6rem;
          font-weight: 700;
          color: #0B1F3A;
        }

        /* Coupon */
        .coupon-wrap {
          margin-bottom: 16px;
        }

        .coupon-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 8px;
          letter-spacing: 0.02em;
        }

        .coupon-input-row {
          display: flex;
          gap: 8px;
        }

        .coupon-input {
          flex: 1;
          padding: 10px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          color: #0B1F3A;
          background: #F5F8FF;
          border: 1.5px solid #E2E9F5;
          border-radius: 9px;
          outline: none;
          transition: border-color 0.2s;
          font-weight: 400;
        }

        .coupon-input::placeholder { color: #B0BAC9; font-weight: 300; }
        .coupon-input:focus { border-color: #1A73E8; }

        .coupon-btn {
          padding: 10px 16px;
          background: #0B1F3A;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          border: none;
          border-radius: 9px;
          cursor: pointer;
          transition: background 0.2s;
          white-space: nowrap;
        }

        .coupon-btn:hover { background: #1A73E8; }

        .coupon-success {
          font-size: 0.78rem;
          color: #0D9E6E;
          font-weight: 500;
          margin-top: 6px;
          display: flex; align-items: center; gap: 5px;
        }

        .coupon-error {
          font-size: 0.78rem;
          color: #EF5350;
          font-weight: 400;
          margin-top: 6px;
        }

        /* CTA button */
        .btn-checkout {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.97rem;
          font-weight: 600;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.25s;
          box-shadow: 0 6px 20px rgba(26,115,232,0.35);
          display: flex; align-items: center; justify-content: center;
          gap: 8px;
          margin-bottom: 10px;
          letter-spacing: 0.01em;
        }

        .btn-checkout:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(26,115,232,0.5);
        }

        .btn-checkout:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .btn-continue-shopping {
          width: 100%;
          padding: 12px;
          background: transparent;
          color: #6B7A8D;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 500;
          border: 1.5px solid #E2E9F5;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          display: block;
          text-align: center;
        }

        .btn-continue-shopping:hover {
          border-color: #1A73E8;
          color: #1A73E8;
          background: rgba(26,115,232,0.04);
        }

        /* Trust items */
        .trust-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 16px;
          border-top: 1px solid #F0F4FB;
          margin-top: 4px;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .trust-item-icon {
          width: 20px; height: 20px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.6rem;
          color: white;
          font-weight: 700;
          flex-shrink: 0;
        }

        /* Payment icons card */
        .payment-card {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .payment-card span {
          font-size: 0.75rem;
          color: #B0BAC9;
          font-weight: 400;
        }

        .payment-icons {
          display: flex;
          gap: 6px;
        }

        .payment-tag {
          background: #F5F8FF;
          border: 1px solid #E2E9F5;
          border-radius: 6px;
          padding: 3px 9px;
          font-size: 0.72rem;
          color: #6B7A8D;
          font-weight: 500;
        }
      `}</style>

      <div className="cart-page">
        {/* ── HERO ── */}
        <section className="cart-hero">
          <div className="cart-hero-bg" />
          <div className="cart-hero-grid" />
          <div className="cart-hero-inner">
            <div>
              <h1>Mon panier</h1>
              <p className="cart-hero-sub">
                {cartItems.length > 0
                  ? `${cartItems.reduce((s, i) => s + i.quantity, 0)} article${cartItems.reduce((s, i) => s + i.quantity, 0) > 1 ? "s" : ""} dans votre panier`
                  : "Votre panier est vide"}
              </p>
            </div>
            {cartItems.length > 0 && (
              <div className="cart-hero-badge">
                <Lock size={14} /> Commande sécurisée SSL
              </div>
            )}
          </div>
        </section>

        <div className="cart-layout">
          {/* ── LEFT: ITEMS ── */}
          <div>
            {/* Shipping progress */}
            {cartItems.length > 0 && (
              <div className="shipping-progress">
                <div className="shipping-progress-header">
                  {shipping === 0 ? (
                    <span className="shipping-free-msg">
                      <PartyPopper size={14} /> Livraison offerte !
                    </span>
                  ) : (
                    <span>
                      Plus que <strong>€{remaining.toFixed(2)}</strong> pour la
                      livraison gratuite
                    </span>
                  )}
                  <span style={{ fontSize: "0.78rem", color: "#B0BAC9" }}>
                    Seuil : €{FREE_SHIPPING_THRESHOLD}
                  </span>
                </div>
                <div className="shipping-bar-track">
                  <div
                    className="shipping-bar-fill"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {cartItems.length > 0 ? (
              <div className="cart-card">
                {/* Header */}
                <div className="cart-table-head">
                  <span>Produit</span>
                  <span>Quantité</span>
                  <span style={{ textAlign: "right" }}>Total</span>
                </div>

                {/* Items */}
                {cartItems.map((item) => (
                   <div key={item.id} className="cart-item">
                     <div className="cart-item-product">
                       <div className="cart-item-img">
                         {item.image ? (
                           <img
                             src={item.image}
                             alt={item.name}
                             style={{
                               width: "100%",
                               height: "100%",
                               objectFit: "cover",
                             }}
                           />
                         ) : (
                           <Package size={24} />
                         )}
                       </div>
                       <div className="cart-item-info">
                         <h3>{item.name}</h3>
                         <p className="unit-price">
                           €{item.price.toFixed(2)} / unité
                         </p>
                         <button
                           className="btn-remove"
                           onClick={() => removeItem(item.id)}
                         >
                           <Trash2 size={14} /> Supprimer
                         </button>
                       </div>
                     </div>

                    <div>
                      <div className="qty-stepper">
                        <button
                          className="qty-btn"
                          onClick={() => updateQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => updateQty(item.id, +1)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-total">
                      €{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}

                {/* Footer */}
                <div className="cart-footer">
                  <Link href="/products" className="btn-continue">
                    ← Continuer vos achats
                  </Link>
                  <button className="btn-clear" onClick={clearCart}>
                    Vider le panier
                  </button>
                </div>
              </div>
            ) : (
              <div className="cart-empty">
                <div className="cart-empty-icon">
                  <ShoppingCart size={42} />
                </div>
                <h3>Votre panier est vide</h3>
                <p>
                  Parcourez notre catalogue et ajoutez vos produits préférés.
                </p>
                <Link href="/products" className="btn-shop">
                  Découvrir nos produits →
                </Link>
              </div>
            )}
          </div>

          {/* ── RIGHT: SUMMARY ── */}
          {cartItems.length > 0 && (
            <div className="order-summary">
              <div className="summary-card">
                <h3 className="summary-title">Résumé de la commande</h3>

                {/* Coupon */}
                <div className="coupon-wrap">
                  <p className="coupon-label">Code promo</p>
                  <div className="coupon-input-row">
                    <input
                      className="coupon-input"
                      placeholder="ex. PHARMA10"
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                        setCouponError("");
                      }}
                      disabled={couponApplied}
                    />
                    <button
                      className="coupon-btn"
                      onClick={applyCoupon}
                      disabled={couponApplied}
                    >
                      {couponApplied ? "OK" : "Appliquer"}
                    </button>
                  </div>
                  {couponApplied && (
                    <p className="coupon-success">
                      <Check size={14} /> Code appliqué — 10% de réduction
                    </p>
                  )}
                  {couponError && <p className="coupon-error">{couponError}</p>}
                </div>

                {/* Rows */}
                <div className="summary-rows">
                  <div className="summary-row">
                    <span className="label">
                      Sous-total (
                      {cartItems.reduce((s, i) => s + i.quantity, 0)} articles)
                    </span>
                    <span className="value">€{subtotal.toFixed(2)}</span>
                  </div>
                  {couponApplied && (
                    <div className="summary-row">
                      <span className="label">Réduction (10%)</span>
                      <span className="value discount">
                        −€{discount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="summary-row">
                    <span className="label">Livraison</span>
                    <span className={`value ${shipping === 0 ? "green" : ""}`}>
                      {shipping === 0 ? "Gratuite" : `€${shipping.toFixed(2)}`}
                    </span>
                  </div>
                </div>

                <div className="summary-divider" />

                <div className="summary-total">
                  <span className="total-label">Total TTC</span>
                  <span className="total-value">€{total.toFixed(2)}</span>
                </div>

                <button className="btn-checkout">
                  <Lock size={14} /> Procéder au paiement
                </button>

                <Link href="/products" className="btn-continue-shopping">
                  ← Continuer mes achats
                </Link>

                <div className="trust-list">
                  {[
                    "Paiement 100% sécurisé",
                    "Livraison sous 24–48h",
                    "Produits certifiés authentiques",
                    "Retours gratuits sous 30 jours",
                  ].map((t) => (
                    <div key={t} className="trust-item">
                      <div className="trust-item-icon">
                        <Check size={13} />
                      </div>
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="payment-card">
                <span>Modes de paiement</span>
                <div className="payment-icons">
                  {["Visa", "Mastercard", "Stripe", "PayPal"].map((p) => (
                    <span key={p} className="payment-tag">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
