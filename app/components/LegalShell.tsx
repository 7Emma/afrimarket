import Link from "next/link";

type LegalSection = {
  title: string;
  body?: string;
  bullets?: string[];
  highlight?: string;
};

type LegalShellProps = {
  badge: string;
  title: string;
  subtitle: string;
  updatedOn: string;
  sections: LegalSection[];
  contactLabel: string;
  contactValue: string;
};

export default function LegalShell({
  badge,
  title,
  subtitle,
  updatedOn,
  sections,
  contactLabel,
  contactValue,
}: LegalShellProps) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .legal-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        .legal-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 72px 24px 86px;
        }

        .legal-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 60% 80% at 85% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 10% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
          pointer-events: none;
        }

        .legal-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .legal-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .legal-badge {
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
          margin-bottom: 18px;
        }

        .legal-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4vw, 3.1rem);
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: white;
          margin-bottom: 12px;
        }

        .legal-hero p {
          max-width: 700px;
          color: rgba(255,255,255,0.48);
          font-size: 0.97rem;
          font-weight: 300;
          line-height: 1.7;
        }

        .legal-meta {
          margin-top: 18px;
          color: rgba(255,255,255,0.36);
          font-size: 0.78rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .legal-content {
          max-width: 1100px;
          margin: -30px auto 0;
          padding: 0 24px 64px;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 22px;
          align-items: start;
        }

        @media (max-width: 940px) {
          .legal-content {
            grid-template-columns: 1fr;
          }
        }

        .legal-main {
          display: grid;
          gap: 16px;
        }

        .legal-card {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 24px 24px;
        }

        .legal-card h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          color: #0B1F3A;
          margin-bottom: 10px;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .legal-card p {
          color: #5A6D84;
          line-height: 1.7;
          font-size: 0.93rem;
          font-weight: 400;
        }

        .legal-list {
          margin-top: 10px;
          display: grid;
          gap: 8px;
        }

        .legal-list li {
          color: #42556E;
          font-size: 0.9rem;
          line-height: 1.45;
          list-style: none;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .legal-list li::before {
          content: "•";
          color: #1A73E8;
          font-size: 1.1rem;
          line-height: 1;
          margin-top: 1px;
        }

        .legal-highlight {
          margin-top: 12px;
          border-left: 3px solid #0AAFB8;
          background: #EEF9FB;
          border-radius: 8px;
          padding: 12px 12px 12px 14px;
          color: #22555A;
          font-size: 0.9rem;
          line-height: 1.55;
        }

        .legal-side {
          position: sticky;
          top: 84px;
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 18px;
        }

        .legal-side h3 {
          font-size: 0.75rem;
          color: #95A5B8;
          text-transform: uppercase;
          letter-spacing: 0.11em;
          margin-bottom: 10px;
        }

        .legal-side p {
          color: #546981;
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .legal-link {
          display: inline-block;
          text-decoration: none;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 0.84rem;
          font-weight: 600;
        }
      `}</style>

      <div className="legal-page">
        <section className="legal-hero">
          <div className="legal-hero-bg" />
          <div className="legal-hero-grid" />
          <div className="legal-hero-inner">
            <span className="legal-badge">{badge}</span>
            <h1>{title}</h1>
            <p>{subtitle}</p>
            <div className="legal-meta">Mise a jour: {updatedOn}</div>
          </div>
        </section>

        <section className="legal-content">
          <div className="legal-main">
            {sections.map((section) => (
              <article key={section.title} className="legal-card">
                <h2>{section.title}</h2>
                {section.body && <p>{section.body}</p>}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="legal-list">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.highlight && (
                  <div className="legal-highlight">{section.highlight}</div>
                )}
              </article>
            ))}
          </div>

          <aside className="legal-side">
            <h3>Contact</h3>
            <p>
              Pour toute demande concernant cette page, ecris nous a:
              <br />
              <strong>{contactLabel}</strong>
              <br />
              {contactValue}
            </p>
            <Link href="/contact" className="legal-link">
              Contacter le support
            </Link>
          </aside>
        </section>
      </div>
    </>
  );
}
