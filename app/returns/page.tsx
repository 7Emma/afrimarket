import Link from "next/link";

const rules = {
  accepted: [
    "Produit non ouvert et en etat neuf",
    "Retour dans les 14 jours apres reception",
    "Emballage d origine conserve",
  ],
  excluded: [
    "Produits ouverts ou utilises",
    "Articles d hygiene descelles",
    "Produits frais ou perissables",
  ],
};

const flow = [
  "Demande de retour depuis le compte ou le support",
  "Validation du dossier en moins de 24h",
  "Reception de l etiquette prepayee",
  "Depot du colis chez le transporteur",
  "Verification a l entrepot et remboursement",
];

export default function ReturnsPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .ret-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        .ret-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 74px 24px 88px;
        }

        .ret-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 58% 82% at 84% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 46% 62% at 12% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
        }

        .ret-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .ret-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .ret-pill {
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

        .ret-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.1rem, 4.2vw, 3rem);
          color: white;
          line-height: 1.08;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }

        .ret-hero p {
          color: rgba(255,255,255,0.48);
          max-width: 650px;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .ret-main {
          max-width: 1100px;
          margin: -30px auto 0;
          padding: 0 24px 70px;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 16px;
          align-items: start;
        }

        @media (max-width: 920px) {
          .ret-main { grid-template-columns: 1fr; }
        }

        .ret-content { display: grid; gap: 16px; }

        .ret-card {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 20px;
        }

        .ret-card h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.35rem;
          margin-bottom: 10px;
          color: #0B1F3A;
        }

        .ret-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        @media (max-width: 720px) { .ret-grid { grid-template-columns: 1fr; } }

        .ret-box {
          border: 1px solid #E6EEF8;
          border-radius: 11px;
          padding: 12px;
        }

        .ret-box.ok { background: #F2FBF6; border-color: #CDEED9; }
        .ret-box.no { background: #FFF4F3; border-color: #F4D4D2; }

        .ret-box h3 {
          font-size: 0.86rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .ret-box.ok h3 { color: #0E7D4C; }
        .ret-box.no h3 { color: #A53B34; }

        .ret-list { display: grid; gap: 7px; }
        .ret-list li { list-style: none; color: #4F657F; font-size: 0.9rem; }

        .ret-flow { display: grid; gap: 10px; }

        .ret-step {
          border: 1px solid #E6EEF8;
          border-radius: 11px;
          padding: 11px;
          color: #4F657F;
          font-size: 0.9rem;
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .ret-step strong {
          min-width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #EEF5FF;
          border: 1px solid #D2E2FA;
          color: #1A73E8;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
        }

        .ret-side {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 16px;
          position: sticky;
          top: 84px;
        }

        .ret-side h3 {
          font-size: 0.78rem;
          color: #95A5B8;
          text-transform: uppercase;
          letter-spacing: 0.11em;
          margin-bottom: 10px;
        }

        .ret-side p {
          color: #546981;
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 12px;
        }

        .ret-btn {
          display: inline-block;
          width: 100%;
          text-align: center;
          text-decoration: none;
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 0.84rem;
          font-weight: 600;
        }

        .ret-btn.primary {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          margin-bottom: 8px;
        }

        .ret-btn.ghost {
          border: 1px solid #D2E1F6;
          background: #F8FBFF;
          color: #23405B;
        }
      `}</style>

      <div className="ret-page">
        <section className="ret-hero">
          <div className="ret-hero-bg" />
          <div className="ret-hero-grid" />
          <div className="ret-hero-inner">
            <span className="ret-pill">Service apres-vente</span>
            <h1>Politique de retours</h1>
            <p>
              Regles de retour, etapes de remboursement et cas particuliers pour commander en confiance.
            </p>
          </div>
        </section>

        <main className="ret-main">
          <section className="ret-content">
            <article className="ret-card">
              <h2>Ce qui est accepte</h2>
              <div className="ret-grid">
                <div className="ret-box ok">
                  <h3>Acceptes</h3>
                  <ul className="ret-list">
                    {rules.accepted.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="ret-box no">
                  <h3>Exclus</h3>
                  <ul className="ret-list">
                    {rules.excluded.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            <article className="ret-card">
              <h2>Processus de retour</h2>
              <div className="ret-flow">
                {flow.map((step, index) => (
                  <div key={step} className="ret-step">
                    <strong>{index + 1}</strong>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <aside className="ret-side">
            <h3>Besoin d aide</h3>
            <p>
              En cas de produit endommage ou erreur de preparation, contacte le support avec ton numero de commande.
            </p>
            <Link href="/contact" className="ret-btn primary">Initier un retour</Link>
            <Link href="/shipping" className="ret-btn ghost">Voir la livraison</Link>
          </aside>
        </main>
      </div>
    </>
  );
}
