"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

const faqs = [
  {
    q: "Quels sont vos délais de livraison ?",
    a: "Nous livrons en 24–48h en France métropolitaine. Les commandes passées avant 14h sont expédiées le jour même.",
  },
  {
    q: "Puis-je retourner un produit ?",
    a: "Oui, vous disposez de 30 jours pour retourner tout produit non ouvert. Le remboursement est effectué sous 5 jours ouvrés.",
  },
  {
    q: "Besoin d'une commande ?",
    a: "Pour les produits soumis à prescription, vous pouvez télécharger votre commande directement lors de la commande.",
  },
  {
    q: "Quel est le minimum de commande ?",
    a: "Aucun minimum ! Commandez même un seul produit. La livraison est offerte dès 49€ d'achat.",
  },
  {
    q: "Mes données personnelles sont-elles sécurisées ?",
    a: "Absolument. Toutes vos données sont chiffrées SSL et nous sommes conformes au RGPD. Nous ne vendons jamais vos informations.",
  },
];

const subjects = [
  { value: "", label: "Sélectionnez un sujet" },
  { value: "product", label: "Question sur un produit" },
  { value: "order", label: "Suivi de commande" },
  { value: "prescription", label: "Commande speciale" },
  { value: "technical", label: "Problème technique" },
  { value: "other", label: "Autre" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900)); // simulate API
    setSubmitted(true);
    setLoading(false);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .contact-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
        }

        /* ── HERO ── */
        .contact-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 80px 24px 90px;
          text-align: center;
        }

        .contact-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 60% 80% at 75% 20%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 20% 80%, rgba(10,175,184,0.22) 0%, transparent 55%);
          pointer-events: none;
        }

        .contact-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .contact-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 560px;
          margin: 0 auto;
        }

        .contact-hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(26,115,232,0.15);
          border: 1px solid rgba(26,115,232,0.3);
          color: #7DBFFF;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 100px;
          margin-bottom: 22px;
        }

        .contact-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 5vw, 3.2rem);
          font-weight: 700;
          color: white;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }

        .contact-hero h1 span {
          background: linear-gradient(135deg, #4FC3F7, #0AAFB8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-hero p {
          color: rgba(255,255,255,0.5);
          font-size: 1rem;
          font-weight: 300;
          line-height: 1.7;
        }

        /* ── CONTACT CARDS ── */
        .contact-cards-wrap {
          max-width: 1100px;
          margin: -36px auto 0;
          padding: 0 24px;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        @media (max-width: 768px) {
          .contact-cards-wrap { grid-template-columns: 1fr; margin-top: -20px; }
        }

        .contact-card {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: all 0.25s;
          text-decoration: none;
          color: inherit;
        }

        .contact-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 40px rgba(11,31,58,0.1);
          border-color: rgba(26,115,232,0.25);
        }

        .contact-card-icon {
          width: 46px; height: 46px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .contact-card-icon svg {
          width: 18px;
          height: 18px;
          color: #21415d;
        }

        .contact-card-body strong {
          display: block;
          font-size: 0.92rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 3px;
        }

        .contact-card-body p {
          font-size: 0.83rem;
          color: #6B7A8D;
          font-weight: 300;
          line-height: 1.5;
        }

        .contact-card-body .contact-link {
          color: #1A73E8;
          font-weight: 500;
          text-decoration: none;
          font-size: 0.83rem;
        }

        /* ── MAIN GRID ── */
        .contact-main {
          max-width: 1100px;
          margin: 48px auto 64px;
          padding: 0 24px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 32px;
        }

        @media (max-width: 900px) {
          .contact-main { grid-template-columns: 1fr; }
        }

        /* ── FORM CARD ── */
        .form-card {
          background: white;
          border-radius: 16px;
          border: 1.5px solid #E2E9F5;
          padding: 36px;
        }

        .form-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.6rem;
          font-weight: 700;
          color: #0B1F3A;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
        }

        .form-card-sub {
          font-size: 0.85rem;
          color: #6B7A8D;
          font-weight: 300;
          margin-bottom: 28px;
        }

        /* Success banner */
        .success-banner {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #F0FDF7;
          border: 1.5px solid #A7F3D0;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .success-icon {
          width: 32px; height: 32px;
          background: #0D9E6E;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: white;
          font-size: 0.9rem;
          flex-shrink: 0;
        }

        .success-banner strong {
          display: block;
          font-size: 0.88rem;
          font-weight: 600;
          color: #065F46;
          margin-bottom: 2px;
        }

        .success-banner p {
          font-size: 0.82rem;
          color: #047857;
          font-weight: 300;
        }

        /* Form elements */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        @media (max-width: 500px) {
          .form-row { grid-template-columns: 1fr; }
        }

        .form-group { margin-bottom: 16px; }

        .form-label {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 7px;
          letter-spacing: 0.01em;
        }

        .form-input,
        .form-select,
        .form-textarea {
          width: 100%;
          padding: 12px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          color: #0B1F3A;
          background: #FAFBFF;
          border: 1.5px solid #E2E9F5;
          border-radius: 10px;
          outline: none;
          transition: all 0.2s;
          font-weight: 400;
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: #B0BAC9;
          font-weight: 300;
        }

        .form-input:focus,
        .form-select:focus,
        .form-textarea:focus {
          border-color: #1A73E8;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.1);
          background: white;
        }

        .form-select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 7L11 1' stroke='%23B0BAC9' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 36px;
        }

        .form-textarea {
          resize: none;
          min-height: 130px;
          line-height: 1.6;
        }

        .char-count {
          text-align: right;
          font-size: 0.75rem;
          color: #B0BAC9;
          margin-top: 4px;
        }

        .btn-submit {
          width: 100%;
          padding: 13px;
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
          margin-top: 4px;
        }

        .btn-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(26,115,232,0.5);
        }

        .btn-submit:disabled { opacity: 0.65; cursor: not-allowed; }

        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── RIGHT COLUMN ── */
        .contact-right {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* FAQ */
        .faq-card {
          background: white;
          border-radius: 16px;
          border: 1.5px solid #E2E9F5;
          overflow: hidden;
        }

        .faq-header {
          padding: 24px 28px 20px;
          border-bottom: 1px solid #F0F4FB;
        }

        .faq-header h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #0B1F3A;
          letter-spacing: -0.02em;
        }

        .faq-item {
          border-bottom: 1px solid #F0F4FB;
        }

        .faq-item:last-child { border-bottom: none; }

        .faq-question {
          width: 100%;
          padding: 16px 28px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 500;
          color: #0B1F3A;
          transition: background 0.15s;
        }

        .faq-question:hover { background: #FAFBFF; }

        .faq-chevron {
          flex-shrink: 0;
          color: #B0BAC9;
          transition: transform 0.25s, color 0.2s;
          font-size: 0.8rem;
        }

        .faq-item.open .faq-chevron {
          transform: rotate(180deg);
          color: #1A73E8;
        }

        .faq-item.open .faq-question {
          color: #1A73E8;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s ease;
          padding: 0 28px;
        }

        .faq-item.open .faq-answer {
          max-height: 200px;
          padding: 0 28px 16px;
        }

        .faq-answer p {
          font-size: 0.84rem;
          color: #6B7A8D;
          line-height: 1.65;
          font-weight: 300;
        }

        /* Urgent box */
        .urgent-box {
          background: #080F1E;
          border-radius: 16px;
          padding: 28px;
          position: relative;
          overflow: hidden;
        }

        .urgent-box-bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 80% at 100% 0%, rgba(26,115,232,0.25) 0%, transparent 60%);
          pointer-events: none;
        }

        .urgent-box-inner { position: relative; z-index: 1; }

        .urgent-box h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
        }

        .urgent-box p {
          font-size: 0.83rem;
          color: rgba(255,255,255,0.45);
          font-weight: 300;
          margin-bottom: 18px;
          line-height: 1.6;
        }

        .urgent-phone {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 12px 16px;
          text-decoration: none;
          transition: background 0.2s;
          margin-bottom: 10px;
        }

        .urgent-phone:hover { background: rgba(255,255,255,0.12); }

        .urgent-phone-icon {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.85rem;
          flex-shrink: 0;
        }

        .urgent-phone-icon svg {
          width: 18px;
          height: 18px;
          color: white;
        }

        .urgent-phone strong {
          display: block;
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
        }

        .urgent-phone span {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.35);
          font-weight: 300;
        }

        .urgent-hours {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.25);
          font-weight: 300;
        }
      `}</style>

      <div className="contact-page">
        {/* ── HERO ── */}
        <section className="contact-hero">
          <div className="contact-hero-bg" />
          <div className="contact-hero-grid" />
          <div className="contact-hero-inner">
            <div className="contact-hero-pill">Support & Contact</div>
            <h1>
              Nous sommes
              <br />
              <span>là pour vous</span>
            </h1>
            <p>
              Une question sur votre commande, un conseil client ou un
              problème technique ? Notre équipe vous répond sous 24h.
            </p>
          </div>
        </section>

        {/* ── CONTACT CARDS ── */}
        <div className="contact-cards-wrap">
          <a href="tel:+33123456789" className="contact-card">
            <div
              className="contact-card-icon"
              style={{ background: "#EEF4FF" }}
            >
              <Phone />
            </div>
            <div className="contact-card-body">
              <strong>Téléphone</strong>
              <span className="contact-link">+33 (0)1 23 45 67 89</span>
              <p>Lun–Ven : 8h–20h · Sam : 9h–13h</p>
            </div>
          </a>

          <a href="mailto:contact@afrimarket.com" className="contact-card">
            <div
              className="contact-card-icon"
              style={{ background: "#E8FDF4" }}
            >
              <Mail />
            </div>
            <div className="contact-card-body">
              <strong>Email</strong>
              <span className="contact-link">contact@afrimarket.com</span>
              <p>Réponse garantie sous 24h</p>
            </div>
          </a>

          <div className="contact-card">
            <div
              className="contact-card-icon"
              style={{ background: "#FDF4E8" }}
            >
              <MapPin />
            </div>
            <div className="contact-card-body">
              <strong>Adresse</strong>
              <p>
                123 Avenue des Champs
                <br />
                75000 Paris, France
              </p>
            </div>
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <div className="contact-main">
          {/* Form */}
          <div className="form-card">
            <h2 className="form-card-title">Envoyez-nous un message</h2>
            <p className="form-card-sub">
              Notre équipe vous répondra dans les plus brefs délais.
            </p>

            {submitted && (
              <div className="success-banner">
                <div className="success-icon">✓</div>
                <div>
                  <strong>Message envoyé avec succès !</strong>
                  <p>
                    Nous vous répondrons dans les 24h. Merci de votre confiance.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Nom complet</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Adresse email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="vous@exemple.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Sujet</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-select"
                >
                  {subjects.map((s) => (
                    <option
                      key={s.value}
                      value={s.value}
                      disabled={s.value === ""}
                    >
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                  placeholder="Décrivez votre demande en détail…"
                  maxLength={500}
                />
                <p className="char-count">{formData.message.length} / 500</p>
              </div>

              <button type="submit" disabled={loading} className="btn-submit">
                {loading ? (
                  <>
                    <div className="spinner" /> Envoi en cours…
                  </>
                ) : (
                  "Envoyer le message →"
                )}
              </button>
            </form>
          </div>

          {/* Right column */}
          <div className="contact-right">
            {/* FAQ accordion */}
            <div className="faq-card">
              <div className="faq-header">
                <h2>Questions fréquentes</h2>
              </div>
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`faq-item ${openFaq === i ? "open" : ""}`}
                >
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {faq.q}
                    <span className="faq-chevron">▼</span>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Urgent box */}
            <div className="urgent-box">
              <div className="urgent-box-bg" />
              <div className="urgent-box-inner">
                <h3>Besoin d&apos;aide urgente ?</h3>
                <p>
                  Pour toute urgence médicale ou question de prescription, notre
                  ligne directe est disponible.
                </p>
                <a href="tel:+33123456789" className="urgent-phone">
                  <div className="urgent-phone-icon">
                    <Phone />
                  </div>
                  <div>
                    <strong>+33 (0)1 23 45 67 89</strong>
                    <span>Ligne directe conseillers</span>
                  </div>
                </a>
                <p className="urgent-hours">
                  Lun–Ven : 8h–20h · Sam : 9h–13h · Dim : fermé
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
