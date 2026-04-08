import Link from "next/link";

const promotions = [
  {
    id: 1,
    title: "Economies panier",
    description: "-10% des 60 EUR d achat",
    code: "PANIER10",
    expires: "31 mars",
    badge: "Top offre",
  },
  {
    id: 2,
    title: "Livraison offerte",
    description: "Livraison standard a 0 EUR",
    code: "SHIPFREE",
    expires: "31 mars",
    badge: "Transport",
  },
  {
    id: 3,
    title: "Famille hebdo",
    description: "-15% sur une selection du quotidien",
    code: "FAMILLE15",
    expires: "22 mars",
    badge: "Courses",
  },
  {
    id: 4,
    title: "Maison propre",
    description: "2 produits entretien achetes = 1 offert",
    code: "CLEAN2",
    expires: "18 mars",
    badge: "Entretien",
  },
  {
    id: 5,
    title: "Petit-dejeuner",
    description: "-20% sur cafe, the et cereales",
    code: "MATIN20",
    expires: "25 mars",
    badge: "Epicerie",
  },
  {
    id: 6,
    title: "Bebe confort",
    description: "Remise immediate sur couches et hygiene",
    code: "BEBE12",
    expires: "30 mars",
    badge: "Bebe",
  },
];

export default function PromotionsPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .promo-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        .promo-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 74px 24px 88px;
        }

        .promo-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 58% 82% at 84% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 46% 62% at 12% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
        }

        .promo-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .promo-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .promo-pill {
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

        .promo-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.1rem, 4.2vw, 3rem);
          color: white;
          line-height: 1.08;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }

        .promo-hero p {
          color: rgba(255,255,255,0.48);
          max-width: 650px;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .promo-main {
          max-width: 1100px;
          margin: -30px auto 0;
          padding: 0 24px 70px;
          position: relative;
          z-index: 2;
          display: grid;
          gap: 16px;
        }

        .promo-band {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          border-radius: 14px;
          padding: 14px 16px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .promo-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        @media (max-width: 980px) { .promo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 620px) { .promo-grid { grid-template-columns: 1fr; } }

        .promo-card {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 18px;
        }

        .promo-tag {
          font-size: 0.72rem;
          border-radius: 99px;
          border: 1px solid #D5E4FA;
          background: #EEF5FF;
          color: #1A73E8;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 4px 8px;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 10px;
        }

        .promo-card h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.25rem;
          margin-bottom: 8px;
          color: #0B1F3A;
        }

        .promo-card p {
          color: #5E738D;
          line-height: 1.65;
          font-size: 0.9rem;
          margin-bottom: 12px;
        }

        .promo-code {
          border: 1px dashed #BFD4F1;
          background: #F8FBFF;
          border-radius: 10px;
          padding: 10px;
          margin-bottom: 10px;
          font-family: monospace;
          font-weight: 700;
          font-size: 1rem;
          color: #1A4E84;
        }

        .promo-exp {
          font-size: 0.78rem;
          color: #8093AA;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .promo-link {
          text-decoration: none;
          display: inline-block;
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 0.83rem;
          font-weight: 600;
          border: 1px solid #D2E1F6;
          background: #F8FBFF;
          color: #23405B;
        }

        .promo-note {
          border-left: 3px solid #0AAFB8;
          background: #EEF9FB;
          border-radius: 8px;
          padding: 12px;
          color: #22555A;
          font-size: 0.9rem;
          line-height: 1.55;
        }
      `}</style>

      <div className="promo-page">
        <section className="promo-hero">
          <div className="promo-hero-bg" />
          <div className="promo-hero-grid" />
          <div className="promo-hero-inner">
            <span className="promo-pill">Offres en cours</span>
            <h1>Promotions</h1>
            <p>
              Codes, remises et avantages du moment pour optimiser tes courses sans compromettre la qualite.
            </p>
          </div>
        </section>

        <main className="promo-main">
          <div className="promo-band">
            <span>6 offres actives cette semaine</span>
            <span>Codes valables sur stocks disponibles</span>
          </div>

          <section className="promo-grid">
            {promotions.map((promo) => (
              <article key={promo.id} className="promo-card">
                <span className="promo-tag">{promo.badge}</span>
                <h2>{promo.title}</h2>
                <p>{promo.description}</p>
                <div className="promo-code">{promo.code}</div>
                <div className="promo-exp">Expire: {promo.expires}</div>
                <Link className="promo-link" href="/products">Appliquer sur mes produits</Link>
              </article>
            ))}
          </section>

          <div className="promo-note">
            Les promotions ne sont pas cumulables entre elles, sauf mention explicite dans la fiche offre.
          </div>
        </main>
      </div>
    </>
  );
}
