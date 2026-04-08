import Link from "next/link";

const sections = [
  {
    id: "1",
    title: "Acceptation des conditions",
    content: `En accédant et en utilisant le site AfriMarket, vous acceptez d'être lié par ces conditions d'utilisation. Si vous n'acceptez pas ces conditions dans leur intégralité, veuillez ne pas utiliser ce site.`,
  },
  {
    id: "2",
    title: "Compte utilisateur",
    content: `Vous êtes responsable de maintenir la confidentialité de votre mot de passe et de votre compte. Vous acceptez de notifier AfriMarket immédiatement de toute utilisation non autorisée.`,
    bullets: [
      "Les utilisateurs doivent être âgés de 18 ans ou plus",
      "Les informations fournies doivent être exactes et à jour",
      "La création de comptes multiples est interdite",
    ],
  },
  {
    id: "3",
    title: "Produits et services",
    content: `AfriMarket s'efforce de fournir des informations exactes sur les produits. Cependant, nous ne garantissons pas que les descriptions, prix ou images sont exempts d'erreurs. Certains produits nécessitent une commande médicale valide, que nous nous réservons le droit de vérifier avant de traiter toute commande.`,
  },
  {
    id: "4",
    title: "Commandes et paiements",
    content: `Toutes les commandes sont soumises à acceptation. AfriMarket peut refuser ou annuler toute commande sans avoir à fournir de justification.`,
    bullets: [
      "Les prix sont affichés en euros TTC",
      "Paiement par carte bancaire (Visa, Mastercard) et Stripe acceptés",
      "Un reçu est envoyé par email après confirmation du paiement",
    ],
  },
  {
    id: "5",
    title: "Livraison et retours",
    content: `Nos délais de livraison sont communiqués à titre indicatif. AfriMarket ne saurait être tenue responsable des retards imputables aux transporteurs.`,
    highlight: {
      label: "Droit de rétractation",
      text: "Vous disposez de 14 jours après réception pour retourner tout produit non ouvert et en bon état, conformément au Code de la consommation.",
    },
  },
  {
    id: "6",
    title: "Limitations de responsabilité",
    content: `AfriMarket ne saurait être tenue responsable des dommages indirects, incidents, spéciaux ou consécutifs résultant de votre utilisation du site ou des produits acquis sur celui-ci.`,
  },
  {
    id: "7",
    title: "Modifications des conditions",
    content: `AfriMarket se réserve le droit de modifier ces conditions à tout moment. Les modifications prennent effet dès leur publication sur le site. Nous vous encourageons à consulter cette page régulièrement.`,
  },
  {
    id: "8",
    title: "Droit applicable",
    content: `Ces conditions sont régies par la loi française. Tout litige relatif à leur interprétation ou à leur exécution sera soumis à la compétence des tribunaux français.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .terms-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
        }

        /* ── HERO ── */
        .terms-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 72px 24px 84px;
        }

        .terms-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 50% 80% at 85% 20%, rgba(26,115,232,0.28) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 10% 80%, rgba(10,175,184,0.2) 0%, transparent 55%);
          pointer-events: none;
        }

        .terms-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .terms-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .terms-hero-left {}

        .terms-hero-pill {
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
          padding: 4px 12px;
          border-radius: 100px;
          margin-bottom: 18px;
        }

        .terms-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4.5vw, 3rem);
          font-weight: 700;
          color: white;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }

        .terms-hero-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 8px;
        }

        .terms-hero-meta span {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.3);
          font-weight: 300;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .terms-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(13,158,110,0.15);
          border: 1px solid rgba(13,158,110,0.3);
          color: #4ADE80;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 100px;
        }

        /* ── LAYOUT ── */
        .terms-layout {
          max-width: 1100px;
          margin: 0 auto;
          padding: 48px 24px 80px;
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 36px;
          align-items: start;
        }

        @media (max-width: 860px) {
          .terms-layout { grid-template-columns: 1fr; }
          .terms-nav { display: none; }
        }

        /* ── SIDEBAR NAV ── */
        .terms-nav {
          position: sticky;
          top: 84px;
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 20px;
        }

        .terms-nav-title {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #B0BAC9;
          margin-bottom: 14px;
          padding-bottom: 12px;
          border-bottom: 1px solid #F0F4FB;
        }

        .terms-nav ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .terms-nav a {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 8px 10px;
          font-size: 0.82rem;
          color: #6B7A8D;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 400;
          transition: all 0.18s;
        }

        .terms-nav a:hover {
          background: #F0F4FB;
          color: #1A73E8;
        }

        .terms-nav-num {
          font-size: 0.7rem;
          font-weight: 700;
          color: #B0BAC9;
          min-width: 18px;
        }

        .terms-nav a:hover .terms-nav-num {
          color: #1A73E8;
        }

        /* ── MAIN ── */
        .terms-main {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .terms-section {
          background: white;
          border-radius: 14px;
          border: 1.5px solid #E2E9F5;
          padding: 32px 36px;
          transition: border-color 0.2s;
          scroll-margin-top: 90px;
        }

        .terms-section:hover {
          border-color: rgba(26,115,232,0.2);
        }

        .terms-section-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 16px;
        }

        .terms-section-num {
          width: 30px; height: 30px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .terms-section h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.15rem;
          font-weight: 600;
          color: #0B1F3A;
          letter-spacing: -0.01em;
        }

        .terms-section p {
          font-size: 0.88rem;
          color: #6B7A8D;
          line-height: 1.75;
          font-weight: 300;
          margin-bottom: 14px;
        }

        .terms-section p:last-child { margin-bottom: 0; }

        .terms-bullets {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 12px;
        }

        .terms-bullets li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.87rem;
          color: #6B7A8D;
          font-weight: 300;
          line-height: 1.55;
        }

        .terms-bullets li::before {
          content: '→';
          color: #1A73E8;
          font-weight: 600;
          flex-shrink: 0;
          margin-top: 0px;
          font-size: 0.8rem;
        }

        .terms-highlight {
          display: flex;
          gap: 14px;
          background: #EEF4FF;
          border: 1px solid #C5D8F7;
          border-left: 3px solid #1A73E8;
          border-radius: 10px;
          padding: 16px;
          margin-top: 16px;
        }

        .terms-highlight-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .terms-highlight strong {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #1A73E8;
          margin-bottom: 4px;
        }

        .terms-highlight p {
          font-size: 0.84rem;
          color: #3B6BB5;
          font-weight: 300;
          margin: 0;
          line-height: 1.6;
        }

        /* ── CONTACT BOX ── */
        .terms-contact {
          background: #080F1E;
          border-radius: 14px;
          padding: 28px 32px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .terms-contact-bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 60% 100% at 100% 50%, rgba(26,115,232,0.2) 0%, transparent 60%);
          pointer-events: none;
        }

        .terms-contact-inner { position: relative; z-index: 1; }

        .terms-contact h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: white;
          margin-bottom: 5px;
        }

        .terms-contact p {
          font-size: 0.84rem;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
        }

        .terms-contact-link {
          position: relative; z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.88rem;
          border-radius: 9px;
          text-decoration: none;
          white-space: nowrap;
          transition: all 0.22s;
          box-shadow: 0 4px 14px rgba(26,115,232,0.35);
          flex-shrink: 0;
        }

        .terms-contact-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(26,115,232,0.5);
        }
      `}</style>

      <div className="terms-page">
        {/* ── HERO ── */}
        <section className="terms-hero">
          <div className="terms-hero-bg" />
          <div className="terms-hero-grid" />
          <div className="terms-hero-inner">
            <div className="terms-hero-left">
              <div className="terms-hero-pill">Document légal</div>
              <h1>Conditions d&apos;utilisation</h1>
              <div className="terms-hero-meta">
                <span>📅 Dernière mise à jour : 6 mars 2024</span>
                <span className="terms-hero-badge">✓ Conforme RGPD</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── LAYOUT ── */}
        <div className="terms-layout">
          {/* Sidebar */}
          <nav className="terms-nav">
            <div className="terms-nav-title">Sommaire</div>
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#section-${s.id}`}>
                    <span className="terms-nav-num">{s.id}.</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Main content */}
          <div className="terms-main">
            {sections.map((s) => (
              <div key={s.id} id={`section-${s.id}`} className="terms-section">
                <div className="terms-section-header">
                  <div className="terms-section-num">{s.id}</div>
                  <h2>{s.title}</h2>
                </div>
                <p>{s.content}</p>
                {s.bullets && (
                  <ul className="terms-bullets">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {s.highlight && (
                  <div className="terms-highlight">
                    <span className="terms-highlight-icon">ℹ️</span>
                    <div>
                      <strong>{s.highlight.label}</strong>
                      <p>{s.highlight.text}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Contact box */}
            <div className="terms-contact">
              <div className="terms-contact-bg" />
              <div className="terms-contact-inner">
                <h3>Une question sur ces conditions ?</h3>
                <p>Notre équipe juridique répond sous 24h à toute demande.</p>
              </div>
              <Link href="/contact" className="terms-contact-link">
                📧 Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
