import Link from "next/link";

const methods = [
  {
    name: "Standard",
    eta: "24 a 48h",
    fee: "4.99 EUR",
    details: [
      "France metropolitaine",
      "Suivi en temps reel",
      "Livraison du lundi au samedi",
    ],
  },
  {
    name: "Express",
    eta: "Le lendemain",
    fee: "9.99 EUR",
    details: [
      "Commande validee avant 13h",
      "Notification SMS et email",
      "Priorite sur la preparation",
    ],
  },
];

const regions = [
  { area: "Ile-de-France", time: "24h", carrier: "Chronopost" },
  { area: "Nord et Est", time: "24-36h", carrier: "DPD" },
  { area: "Ouest", time: "24-36h", carrier: "Chronopost" },
  { area: "Sud", time: "48h", carrier: "DPD" },
  { area: "DOM-TOM", time: "5-7 jours", carrier: "La Poste" },
  { area: "Europe", time: "3-5 jours", carrier: "DHL" },
];

export default function ShippingPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .ship-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        .ship-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 74px 24px 88px;
        }

        .ship-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 58% 82% at 84% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 46% 62% at 12% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
        }

        .ship-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .ship-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .ship-pill {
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
          margin-bottom: 16px;
        }

        .ship-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.1rem, 4.2vw, 3rem);
          color: white;
          line-height: 1.08;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }

        .ship-hero p {
          color: rgba(255,255,255,0.48);
          max-width: 650px;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .ship-main {
          max-width: 1100px;
          margin: -30px auto 0;
          padding: 0 24px 70px;
          position: relative;
          z-index: 2;
          display: grid;
          gap: 16px;
        }

        .ship-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        @media (max-width: 860px) {
          .ship-grid { grid-template-columns: 1fr; }
        }

        .ship-card {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 20px;
        }

        .ship-card h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.45rem;
          margin-bottom: 10px;
          color: #0B1F3A;
          letter-spacing: -0.01em;
        }

        .ship-meta {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 12px;
        }

        .ship-tag {
          border-radius: 99px;
          border: 1px solid #D5E4FA;
          background: #EEF5FF;
          color: #1A73E8;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 4px 8px;
          font-weight: 600;
        }

        .ship-list { display: grid; gap: 8px; }

        .ship-list li {
          list-style: none;
          color: #5E738D;
          font-size: 0.9rem;
          display: flex;
          gap: 8px;
        }

        .ship-list li::before {
          content: "•";
          color: #0AAFB8;
          font-weight: 700;
        }

        .ship-table {
          display: grid;
          gap: 8px;
        }

        .ship-row {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 11px;
          padding: 12px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1fr;
          gap: 10px;
          font-size: 0.88rem;
          color: #4F657F;
        }

        @media (max-width: 700px) {
          .ship-row { grid-template-columns: 1fr; }
        }

        .ship-note {
          border-left: 3px solid #0AAFB8;
          background: #EEF9FB;
          border-radius: 8px;
          padding: 12px;
          color: #22555A;
          font-size: 0.9rem;
          line-height: 1.55;
        }

        .ship-cta {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .ship-btn {
          text-decoration: none;
          display: inline-block;
          padding: 11px 14px;
          border-radius: 9px;
          font-size: 0.86rem;
          font-weight: 600;
        }

        .ship-btn.primary {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
        }

        .ship-btn.ghost {
          border: 1px solid #D2E1F6;
          color: #23405B;
          background: #F8FBFF;
        }
      `}</style>

      <div className="ship-page">
        <section className="ship-hero">
          <div className="ship-hero-bg" />
          <div className="ship-hero-grid" />
          <div className="ship-hero-inner">
            <span className="ship-pill">Logistique</span>
            <h1>Informations de livraison</h1>
            <p>
              Delais, frais et zones couvertes pour planifier tes commandes sans surprise.
            </p>
          </div>
        </section>

        <main className="ship-main">
          <section className="ship-grid">
            {methods.map((method) => (
              <article key={method.name} className="ship-card">
                <h2>{method.name}</h2>
                <div className="ship-meta">
                  <span className="ship-tag">Delai: {method.eta}</span>
                  <span className="ship-tag">Frais: {method.fee}</span>
                </div>
                <ul className="ship-list">
                  {method.details.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="ship-card">
            <h2>Delais par zone</h2>
            <div className="ship-table">
              {regions.map((row) => (
                <div key={row.area} className="ship-row">
                  <strong>{row.area}</strong>
                  <span>{row.time}</span>
                  <span>{row.carrier}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="ship-card">
            <h2>Suivi de commande</h2>
            <p style={{ color: "#5E738D", lineHeight: 1.7, marginBottom: 12 }}>
              Un email de suivi est envoye des que le colis quitte l entrepot. Tu peux aussi retrouver le suivi depuis ton compte client.
            </p>
            <div className="ship-note">
              Les delais sont indicatifs et peuvent varier pendant les periodes de forte activite.
            </div>
            <div className="ship-cta" style={{ marginTop: 14 }}>
              <Link href="/account" className="ship-btn primary">Suivre ma commande</Link>
              <Link href="/contact" className="ship-btn ghost">Contacter le support</Link>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
