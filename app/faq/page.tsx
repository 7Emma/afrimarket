"use client";

import Link from "next/link";
import { useState } from "react";

type FAQItem = {
  category: string;
  questions: Array<{ q: string; a: string }>;
};

const faqData: FAQItem[] = [
  {
    category: "Compte et acces",
    questions: [
      {
        q: "Comment creer un compte client ?",
        a: "Utilise la page inscription avec ton email principal. Tu recevras ensuite un email de validation pour activer le compte.",
      },
      {
        q: "Je ne recois pas le code de connexion, que faire ?",
        a: "Verifie le dossier spam puis demande un nouvel envoi. Si le probleme persiste, contacte le support avec ton email de compte.",
      },
    ],
  },
  {
    category: "Commandes et paiement",
    questions: [
      {
        q: "Quels moyens de paiement sont acceptes ?",
        a: "Cartes bancaires principales via Stripe, ainsi que les moyens additionnels proposes pendant le checkout.",
      },
      {
        q: "Puis je modifier une commande ?",
        a: "Oui si la commande est encore en preparation. Une fois expediee, il faut passer par la procedure de retour.",
      },
    ],
  },
  {
    category: "Livraison et retours",
    questions: [
      {
        q: "Quels sont les delais habituels ?",
        a: "Standard: 24 a 48h en France metropolitaine. Express: le lendemain pour les commandes valides avant 13h.",
      },
      {
        q: "Comment lancer un retour ?",
        a: "Depuis ton compte ou la page contact. Nous validons la demande et envoyons une etiquette prepayee.",
      },
    ],
  },
  {
    category: "Donnees et securite",
    questions: [
      {
        q: "Mes donnees sont elles protegees ?",
        a: "Oui. Les donnees sensibles sont chiffrees et l acces est strictement restreint selon les besoins operationnels.",
      },
      {
        q: "Comment exporter mes donnees ?",
        a: "Fais la demande depuis ton espace compte ou par email. Nous te repondons selon le cadre RGPD.",
      },
    ],
  },
];

export default function FAQPage() {
  const [expanded, setExpanded] = useState<string | null>("0-0");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .faq-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        .faq-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 74px 24px 88px;
        }

        .faq-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 58% 82% at 84% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 46% 62% at 12% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
        }

        .faq-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .faq-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .faq-pill {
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

        .faq-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.1rem, 4.2vw, 3rem);
          color: white;
          line-height: 1.08;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }

        .faq-hero p {
          color: rgba(255,255,255,0.48);
          max-width: 650px;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .faq-main {
          max-width: 1100px;
          margin: -30px auto 0;
          padding: 0 24px 70px;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 290px;
          gap: 16px;
          align-items: start;
        }

        @media (max-width: 940px) {
          .faq-main { grid-template-columns: 1fr; }
        }

        .faq-content { display: grid; gap: 16px; }

        .faq-section {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          overflow: hidden;
        }

        .faq-section h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          padding: 16px 18px;
          border-bottom: 1px solid #ECF2FA;
          color: #0B1F3A;
        }

        .faq-item { border-bottom: 1px solid #ECF2FA; }
        .faq-item:last-child { border-bottom: none; }

        .faq-question {
          width: 100%;
          border: none;
          background: white;
          text-align: left;
          padding: 14px 18px;
          display: flex;
          justify-content: space-between;
          gap: 10px;
          cursor: pointer;
          color: #213F5D;
          font-size: 0.92rem;
          font-weight: 600;
        }

        .faq-question:hover { background: #F8FBFF; }

        .faq-question span:last-child {
          color: #1A73E8;
          font-size: 1rem;
          font-weight: 700;
        }

        .faq-answer {
          padding: 0 18px 14px;
          color: #5E738D;
          line-height: 1.65;
          font-size: 0.9rem;
        }

        .faq-side {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 16px;
          position: sticky;
          top: 84px;
        }

        .faq-side h3 {
          font-size: 0.78rem;
          color: #95A5B8;
          text-transform: uppercase;
          letter-spacing: 0.11em;
          margin-bottom: 10px;
        }

        .faq-side p {
          color: #546981;
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 12px;
        }

        .faq-link {
          display: inline-block;
          width: 100%;
          text-align: center;
          text-decoration: none;
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 0.84rem;
          font-weight: 600;
        }

        .faq-link.primary {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          margin-bottom: 8px;
        }

        .faq-link.ghost {
          border: 1px solid #D2E1F6;
          background: #F8FBFF;
          color: #23405B;
        }
      `}</style>

      <div className="faq-page">
        <section className="faq-hero">
          <div className="faq-hero-bg" />
          <div className="faq-hero-grid" />
          <div className="faq-hero-inner">
            <span className="faq-pill">Support client</span>
            <h1>Foire aux questions</h1>
            <p>
              Les reponses rapides aux sujets les plus frequents: compte, commandes, livraison, retours et securite.
            </p>
          </div>
        </section>

        <main className="faq-main">
          <section className="faq-content">
            {faqData.map((section, sectionIndex) => (
              <article key={section.category} className="faq-section">
                <h2>{section.category}</h2>
                {section.questions.map((item, index) => {
                  const id = `${sectionIndex}-${index}`;
                  const isOpen = expanded === id;

                  return (
                    <div key={id} className="faq-item">
                      <button
                        className="faq-question"
                        onClick={() => setExpanded(isOpen ? null : id)}
                      >
                        <span>{item.q}</span>
                        <span>{isOpen ? "−" : "+"}</span>
                      </button>
                      {isOpen && <p className="faq-answer">{item.a}</p>}
                    </div>
                  );
                })}
              </article>
            ))}
          </section>

          <aside className="faq-side">
            <h3>Toujours bloque</h3>
            <p>
              Si tu ne trouves pas la reponse exacte, notre equipe support peut te guider avec ton numero de commande.
            </p>
            <Link href="/contact" className="faq-link primary">Contacter le support</Link>
            <Link href="/shipping" className="faq-link ghost">Voir la livraison</Link>
          </aside>
        </main>
      </div>
    </>
  );
}
