"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import Link from "next/link";
import { SUPERMARKET_DEMO_PRODUCTS } from "@/app/lib/supermarket";
import { Check, CheckCircle2, CreditCard, Lock, MapPin, Package, Truck, Zap } from "lucide-react";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
};

type PaymentMethod = "card" | "paypal";
type DeliveryOption = "standard" | "express";

const cartItems = [
  {
    id: 1,
    name: SUPERMARKET_DEMO_PRODUCTS[0].name,
    icon: Package,
    category: SUPERMARKET_DEMO_PRODUCTS[0].category,
    price: SUPERMARKET_DEMO_PRODUCTS[0].price,
    quantity: 2,
  },
  {
    id: 2,
    name: SUPERMARKET_DEMO_PRODUCTS[6].name,
    icon: Package,
    category: SUPERMARKET_DEMO_PRODUCTS[6].category,
    price: SUPERMARKET_DEMO_PRODUCTS[6].price,
    quantity: 1,
  },
];

const DELIVERY_OPTIONS = {
  standard: { label: "Livraison standard", subtitle: "Sous 48h", price: 4.99, icon: Package },
  express: { label: "Livraison express", subtitle: "Sous 24h", price: 9.99, icon: Zap },
};

const steps = [
  { id: 1, label: "Adresse", icon: MapPin },
  { id: 2, label: "Livraison", icon: Truck },
  { id: 3, label: "Paiement", icon: CreditCard },
  { id: 4, label: "Confirmation", icon: Check },
];

const ORDER_ID = "CMD-" + Math.floor(10000 + Math.random() * 90000);

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState<DeliveryOption>("standard");
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [formData, setFormData] = useState<FormData>({
    firstName: "", lastName: "", email: "", phone: "",
    street: "", city: "", zipCode: "", country: "France",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const subtotal  = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping  = DELIVERY_OPTIONS[delivery].price;
  const total     = subtotal + shipping;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .checkout-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        /* ── HERO ── */
        .checkout-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 52px 24px 64px;
        }

        .checkout-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 50% 80% at 90% 20%, rgba(26,115,232,0.28) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 5% 85%, rgba(10,175,184,0.18) 0%, transparent 55%);
          pointer-events: none;
        }

        .checkout-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .checkout-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .checkout-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.9rem, 4vw, 2.8rem);
          font-weight: 700;
          color: white;
          letter-spacing: -0.02em;
          margin-bottom: 20px;
        }

        /* Step bar */
        .step-bar {
          display: flex;
          align-items: center;
          gap: 0;
        }

        .step-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .step-dot {
          width: 34px; height: 34px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.78rem;
          font-weight: 700;
          transition: all 0.3s;
          flex-shrink: 0;
          border: 2px solid transparent;
        }

        .step-dot.done {
          background: #0D9E6E;
          color: white;
          box-shadow: 0 0 0 3px rgba(13,158,110,0.25);
        }

        .step-dot.active {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          box-shadow: 0 0 0 4px rgba(26,115,232,0.3);
        }

        .step-dot.pending {
          background: rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.3);
          border-color: rgba(255,255,255,0.1);
        }

        .step-label {
          font-size: 0.78rem;
          font-weight: 500;
          transition: color 0.3s;
        }

        .step-label.done   { color: #4ADE80; }
        .step-label.active { color: white; }
        .step-label.pending{ color: rgba(255,255,255,0.3); }

        @media (max-width: 480px) { .step-label { display: none; } }

        .step-connector {
          flex: 1;
          height: 1.5px;
          margin: 0 10px;
          background: rgba(255,255,255,0.1);
          min-width: 24px;
          max-width: 60px;
        }

        .step-connector.done { background: rgba(74,222,128,0.5); }

        /* ── LAYOUT ── */
        .checkout-layout {
          max-width: 1100px;
          margin: 0 auto;
          padding: 36px 24px 72px;
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 28px;
          align-items: start;
        }

        @media (max-width: 900px) {
          .checkout-layout { grid-template-columns: 1fr; }
        }

        /* ── FORM CARD ── */
        .form-card {
          background: white;
          border-radius: 16px;
          border: 1.5px solid #E2E9F5;
          padding: 32px 36px;
        }

        .form-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
          padding-bottom: 20px;
          border-bottom: 1px solid #F0F4FB;
        }

        .form-card-header-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem;
          flex-shrink: 0;
        }

        .form-card-header h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.35rem;
          font-weight: 600;
          color: #0B1F3A;
          letter-spacing: -0.01em;
        }

        /* Inputs */
        .form-row {
          display: grid;
          gap: 14px;
        }

        .form-row.cols-2 { grid-template-columns: 1fr 1fr; }
        .form-row.cols-3 { grid-template-columns: 1fr 2fr 1fr; }

        @media (max-width: 560px) {
          .form-row.cols-2,
          .form-row.cols-3 { grid-template-columns: 1fr; }
        }

        .form-group { margin-bottom: 16px; }

        .form-label {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 7px;
          letter-spacing: 0.01em;
        }

        .form-input, .form-select {
          width: 100%;
          padding: 11px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          color: #0B1F3A;
          background: #FAFBFF;
          border: 1.5px solid #E2E9F5;
          border-radius: 9px;
          outline: none;
          transition: all 0.2s;
          font-weight: 400;
        }

        .form-input::placeholder { color: #B0BAC9; font-weight: 300; }
        .form-input:focus, .form-select:focus {
          border-color: #1A73E8;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.1);
          background: white;
        }

        .form-select {
          appearance: none;
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg width='11' height='7' viewBox='0 0 11 7' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5.5 6L10 1' stroke='%23B0BAC9' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
          padding-right: 32px;
        }

        /* Delivery options */
        .delivery-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .delivery-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border: 1.5px solid #E2E9F5;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .delivery-option.selected {
          border-color: #1A73E8;
          background: #EEF4FF;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.1);
        }

        .delivery-option-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .delivery-option-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: #F5F8FF;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem;
          transition: background 0.2s;
        }

        .delivery-option.selected .delivery-option-icon {
          background: white;
        }

        .delivery-option strong {
          display: block;
          font-size: 0.9rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 2px;
        }

        .delivery-option span {
          font-size: 0.78rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .delivery-option-price {
          font-family: 'Playfair Display', serif;
          font-size: 1rem;
          font-weight: 600;
          color: #1A73E8;
        }

        /* Payment options */
        .payment-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        .payment-option {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          border: 1.5px solid #E2E9F5;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .payment-option.selected {
          border-color: #1A73E8;
          background: #EEF4FF;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.1);
        }

        .payment-radio {
          width: 18px; height: 18px;
          border-radius: 50%;
          border: 2px solid #E2E9F5;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
        }

        .payment-option.selected .payment-radio {
          border-color: #1A73E8;
          background: #1A73E8;
        }

        .payment-radio-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: white;
          opacity: 0;
          transition: opacity 0.2s;
        }

        .payment-option.selected .payment-radio-dot { opacity: 1; }

        .payment-option strong {
          display: block;
          font-size: 0.9rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 2px;
        }

        .payment-option span {
          font-size: 0.78rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .payment-option-icon {
          font-size: 1.4rem;
          margin-left: auto;
        }

        .stripe-note {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #EEF4FF;
          border: 1px solid #C5D8F7;
          border-radius: 10px;
          padding: 14px 16px;
          margin-bottom: 24px;
        }

        .stripe-note p {
          font-size: 0.82rem;
          color: #3B6BB5;
          font-weight: 300;
          line-height: 1.6;
        }

        /* Card fields */
        .card-fields {
          background: #FAFBFF;
          border: 1.5px solid #E2E9F5;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 20px;
        }

        .card-fields-title {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #B0BAC9;
          margin-bottom: 14px;
        }

        /* Navigation buttons */
        .form-nav {
          display: flex;
          gap: 12px;
          margin-top: 4px;
        }

        .btn-back {
          padding: 12px 24px;
          background: transparent;
          color: #6B7A8D;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          border: 1.5px solid #E2E9F5;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .btn-back:hover { border-color: #1A73E8; color: #1A73E8; background: rgba(26,115,232,0.04); }

        .btn-next {
          flex: 1;
          padding: 13px 24px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.25s;
          box-shadow: 0 6px 20px rgba(26,115,232,0.35);
          display: flex; align-items: center; justify-content: center;
          gap: 8px;
        }

        .btn-next:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(26,115,232,0.5);
        }

        /* ── CONFIRMATION ── */
        .confirmation {
          text-align: center;
          padding: 16px 0;
        }

        .confirmation-check {
          width: 72px; height: 72px;
          background: linear-gradient(135deg, #0D9E6E, #0AAFB8);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.8rem;
          margin: 0 auto 20px;
          box-shadow: 0 8px 24px rgba(13,158,110,0.35);
        }

        .confirmation h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #0B1F3A;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .confirmation-order-id {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #F5F8FF;
          border: 1.5px solid #E2E9F5;
          border-radius: 8px;
          padding: 7px 16px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #6B7A8D;
          margin-bottom: 28px;
          font-family: monospace;
          letter-spacing: 0.05em;
        }

        .confirmation-bullets {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: #EDFAF3;
          border: 1px solid #A7F3D0;
          border-radius: 12px;
          padding: 20px 24px;
          margin-bottom: 28px;
          text-align: left;
        }

        .confirmation-bullet {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.87rem;
          color: #065F46;
          font-weight: 400;
        }

        .confirmation-bullet-icon {
          width: 22px; height: 22px;
          background: #0D9E6E;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        .confirmation-btns {
          display: flex;
          gap: 12px;
        }

        .btn-conf-outline {
          flex: 1;
          padding: 12px;
          background: transparent;
          color: #1A73E8;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          border: 1.5px solid #C5D8F7;
          border-radius: 10px;
          cursor: pointer;
          text-decoration: none;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s;
        }

        .btn-conf-outline:hover { background: rgba(26,115,232,0.06); border-color: #1A73E8; }

        .btn-conf-primary {
          flex: 1;
          padding: 12px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          text-decoration: none;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.22s;
          box-shadow: 0 4px 14px rgba(26,115,232,0.3);
        }

        .btn-conf-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(26,115,232,0.45); }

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
          padding: 22px;
        }

        .summary-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #0B1F3A;
          letter-spacing: -0.01em;
          margin-bottom: 18px;
        }

        .summary-items {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-bottom: 16px;
          border-bottom: 1px solid #F0F4FB;
          margin-bottom: 16px;
        }

        .summary-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .summary-item-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #EEF4FF, #E4F5FB);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem;
          flex-shrink: 0;
          border: 1px solid #E2E9F5;
        }

        .summary-item-name {
          flex: 1;
        }

        .summary-item-name strong {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: #0B1F3A;
        }

        .summary-item-name span {
          font-size: 0.74rem;
          color: #B0BAC9;
          font-weight: 300;
        }

        .summary-item-price {
          font-size: 0.85rem;
          font-weight: 600;
          color: #0B1F3A;
        }

        .summary-rows {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 14px;
        }

        .summary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .summary-row .label {
          font-size: 0.83rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .summary-row .value {
          font-size: 0.83rem;
          font-weight: 500;
          color: #0B1F3A;
        }

        .summary-divider {
          height: 1px;
          background: #F0F4FB;
          margin: 4px 0 14px;
        }

        .summary-total {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .summary-total .total-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: #0B1F3A;
        }

        .summary-total .total-value {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #0B1F3A;
        }

        /* Trust card */
        .trust-card {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .trust-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.79rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .trust-row-icon {
          width: 18px; height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          display: flex; align-items: center; justify-content: center;
          color: white;
          font-size: 0.55rem;
          font-weight: 700;
          flex-shrink: 0;
        }
      `}</style>

      <div className="checkout-page">

        {/* ── HERO ── */}
        <section className="checkout-hero">
          <div className="checkout-hero-bg" />
          <div className="checkout-hero-grid" />
          <div className="checkout-hero-inner">
            <h1>Finaliser la commande</h1>
            <div className="step-bar">
              {steps.map((s, i) => {
                const state = s.id < step ? "done" : s.id === step ? "active" : "pending";
                return (
                  <>
                    <div key={s.id} className="step-item">
                      <div className={`step-dot ${state}`}>
                        {state === "done" ? <Check size={14} /> : <s.icon size={14} />}
                      </div>
                      <span className={`step-label ${state}`}>{s.label}</span>
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`step-connector ${s.id < step ? "done" : ""}`} />
                    )}
                  </>
                );
              })}
            </div>
          </div>
        </section>

        <div className="checkout-layout">

          {/* ── MAIN FORM ── */}
          <div>

            {/* STEP 1 — Address */}
            {step === 1 && (
              <div className="form-card">
                <div className="form-card-header">
                  <div className="form-card-header-icon">
                    <MapPin size={16} />
                  </div>
                  <h2>Adresse de livraison</h2>
                </div>

                <div className="form-row cols-2">
                  <div className="form-group">
                    <label className="form-label">Prénom</label>
                    <input className="form-input" type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Jean" autoComplete="given-name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nom</label>
                    <input className="form-input" type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Dupont" autoComplete="family-name" />
                  </div>
                </div>

                <div className="form-row cols-2">
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="vous@exemple.com" autoComplete="email" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Téléphone</label>
                    <input className="form-input" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+33 6 12 34 56 78" autoComplete="tel" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Adresse</label>
                  <input className="form-input" type="text" name="street" value={formData.street} onChange={handleChange} placeholder="123 rue de la Paix" autoComplete="street-address" />
                </div>

                <div className="form-row cols-3">
                  <div className="form-group">
                    <label className="form-label">Code postal</label>
                    <input className="form-input" type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="75000" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Ville</label>
                    <input className="form-input" type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Paris" autoComplete="address-level2" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pays</label>
                    <select className="form-select" name="country" value={formData.country} onChange={handleChange}>
                      <option>France</option>
                      <option>Belgique</option>
                      <option>Suisse</option>
                      <option>Luxembourg</option>
                    </select>
                  </div>
                </div>

                <div className="form-nav">
                  <Link href="/cart" className="btn-back">← Panier</Link>
                  <button className="btn-next" onClick={() => setStep(2)}>
                    Choisir la livraison →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 — Delivery */}
            {step === 2 && (
              <div className="form-card">
                <div className="form-card-header">
                  <div className="form-card-header-icon">
                    <Truck size={16} />
                  </div>
                  <h2>Mode de livraison</h2>
                </div>

                <div className="delivery-options">
                  {(Object.entries(DELIVERY_OPTIONS) as [DeliveryOption, typeof DELIVERY_OPTIONS["standard"]][]).map(([key, opt]) => (
                    <div
                      key={key}
                      className={`delivery-option ${delivery === key ? "selected" : ""}`}
                      onClick={() => setDelivery(key)}
                    >
                      <div className="delivery-option-left">
                        <div className="delivery-option-icon">
                          <opt.icon size={16} />
                        </div>
                        <div>
                          <strong>{opt.label}</strong>
                          <span>{opt.subtitle}</span>
                        </div>
                      </div>
                      <span className="delivery-option-price">€{opt.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="form-nav">
                  <button className="btn-back" onClick={() => setStep(1)}>← Retour</button>
                  <button className="btn-next" onClick={() => setStep(3)}>
                    Choisir le paiement →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 — Payment */}
            {step === 3 && (
              <div className="form-card">
                <div className="form-card-header">
                  <div className="form-card-header-icon">
                    <CreditCard size={16} />
                  </div>
                  <h2>Mode de paiement</h2>
                </div>

                <div className="payment-options">
                  {([
                    { key: "card", label: "Carte bancaire", sub: "Visa, Mastercard, American Express", icon: CreditCard },
                    { key: "paypal", label: "PayPal", sub: "Paiement sécurisé via PayPal", icon: Package },
                  ] as { key: PaymentMethod; label: string; sub: string; icon: ComponentType<{ size?: number }> }[]).map((opt) => (
                    <div
                      key={opt.key}
                      className={`payment-option ${payment === opt.key ? "selected" : ""}`}
                      onClick={() => setPayment(opt.key)}
                    >
                      <div className="payment-radio">
                        <div className="payment-radio-dot" />
                      </div>
                      <div>
                        <strong>{opt.label}</strong>
                        <span>{opt.sub}</span>
                      </div>
                      <span className="payment-option-icon">
                        <opt.icon size={16} />
                      </span>
                    </div>
                  ))}
                </div>

                {payment === "card" && (
                  <div className="card-fields">
                    <p className="card-fields-title">Données de carte</p>
                    <div className="form-group">
                      <label className="form-label">Numéro de carte</label>
                      <input className="form-input" type="text" placeholder="1234 5678 9012 3456" maxLength={19} />
                    </div>
                    <div className="form-row cols-2">
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Expiration</label>
                        <input className="form-input" type="text" placeholder="MM/AA" maxLength={5} />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">CVV</label>
                        <input className="form-input" type="text" placeholder="•••" maxLength={4} />
                      </div>
                    </div>
                  </div>
                )}

                <div className="stripe-note">
                  <span>
                    <Lock size={14} />
                  </span>
                  <p>Paiement sécurisé via Stripe. Vos données bancaires ne sont jamais stockées chez AfriMarket — elles sont chiffrées et traitées directement par Stripe.</p>
                </div>

                <div className="form-nav">
                  <button className="btn-back" onClick={() => setStep(2)}>← Retour</button>
                  <button className="btn-next" onClick={() => setStep(4)}>
                    <Lock size={14} /> Confirmer le paiement
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 — Confirmation */}
            {step === 4 && (
              <div className="form-card">
                <div className="confirmation">
                  <div className="confirmation-check">
                    <CheckCircle2 size={30} />
                  </div>
                  <h2>Commande confirmée !</h2>
                  <div className="confirmation-order-id">#{ORDER_ID}</div>
                  <div className="confirmation-bullets">
                    {[
                      `Email de confirmation envoyé à ${formData.email || "votre adresse"}`,
                      "Suivi de colis disponible dans Mon compte",
                      `Livraison ${DELIVERY_OPTIONS[delivery].subtitle.toLowerCase()} — ${delivery === "express" ? "demain" : "dans 48h"}`,
                      "Nos conseillers restent disponibles si vous avez des questions",
                    ].map((msg) => (
                      <div key={msg} className="confirmation-bullet">
                        <div className="confirmation-bullet-icon">
                          <Check size={13} />
                        </div>
                        {msg}
                      </div>
                    ))}
                  </div>
                  <div className="confirmation-btns">
                    <Link href="/dashboard/orders" className="btn-conf-outline">Mes commandes</Link>
                    <Link href="/products" className="btn-conf-primary">Continuer les achats →</Link>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* ── ORDER SUMMARY ── */}
          <div className="order-summary">
            <div className="summary-card">
              <h3 className="summary-title">Résumé de commande</h3>

              <div className="summary-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="summary-item">
                    <div className="summary-item-icon">
                      <item.icon size={16} />
                    </div>
                    <div className="summary-item-name">
                      <strong>{item.name}</strong>
                      <span>× {item.quantity} · {item.category}</span>
                    </div>
                    <span className="summary-item-price">€{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="summary-rows">
                <div className="summary-row">
                  <span className="label">Sous-total</span>
                  <span className="value">€{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Livraison ({DELIVERY_OPTIONS[delivery].subtitle})</span>
                  <span className="value">€{shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="summary-divider" />

              <div className="summary-total">
                <span className="total-label">Total TTC</span>
                <span className="total-value">€{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="trust-card">
              {[
                "Paiement 100% sécurisé (SSL)",
                "Produits certifiés authentiques",
                "Retours gratuits 30 jours",
                "Support conseiller 7j/7",
              ].map((t) => (
                <div key={t} className="trust-row">
                  <div className="trust-row-icon">
                    <Check size={13} />
                  </div>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
