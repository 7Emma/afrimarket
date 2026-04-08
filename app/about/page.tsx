import Link from "next/link";
import { Heart, Rocket, ShieldCheck, ShoppingCart } from "lucide-react";

const values = [
  {
    icon: ShoppingCart,
    title: "Qualité certifiée",
    desc: "Tous nos produits proviennent directement de fabricants verifies selon des standards stricts. Chaque lot est vérifié avant expédition.",
    color: "#EEF4FF",
    accent: "#1A73E8",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité totale",
    desc: "Données médicales chiffrées SSL, conformité RGPD stricte. Votre vie privée est intouchable.",
    color: "#E8FDF4",
    accent: "#0D9E6E",
  },
  {
    icon: Heart,
    title: "Bien-être d'abord",
    desc: "Chaque décision que nous prenons est guidée par une seule question : est-ce bon pour la santé de nos clients ?",
    color: "#FDF4E8",
    accent: "#E8790D",
  },
  {
    icon: Rocket,
    title: "Innovation continue",
    desc: "Nous investissons constamment dans la technologie pour vous offrir la meilleure expérience en ligne.",
    color: "#F4EEFF",
    accent: "#8B5CF6",
  },
];

const team = [
  {
    name: "Dr. Marie Dupont",
    role: "Responsable commerciale",
    initial: "MD",
    grad: ["#1A73E8", "#0AAFB8"],
  },
  {
    name: "Jean Moreau",
    role: "Directeur technique",
    initial: "JM",
    grad: ["#8B5CF6", "#1A73E8"],
  },
  {
    name: "Sophie Bernard",
    role: "Responsable clientèle",
    initial: "SB",
    grad: ["#0D9E6E", "#0AAFB8"],
  },
  {
    name: "Pierre Lefevre",
    role: "Spécialiste logistique",
    initial: "PL",
    grad: ["#E8790D", "#E8C30D"],
  },
];

const stats = [
  { value: "50 000+", label: "Clients satisfaits" },
  { value: "10 000+", label: "Produits disponibles" },
  { value: "98 %", label: "Taux de satisfaction" },
  { value: "24 h", label: "Livraison standard" },
];

const timeline = [
  {
    year: "2024",
    title: "Fondation",
    desc: "AfriMarket est née d'une idée simple : rendre la santé accessible à tous, partout en France.",
  },
  {
    year: "2024",
    title: "Certification qualite",
    desc: "Obtention de l'agrément officiel pour la vente de produits en ligne.",
  },
  {
    year: "2025",
    title: "10 000 clients",
    desc: "Un premier cap symbolique — 10 000 familles nous font confiance.",
  },
  {
    year: "2025",
    title: "Livraison express",
    desc: "Lancement de la livraison en 24h partout en France métropolitaine.",
  },
];

export default function AboutPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .about-page {
          font-family: 'DM Sans', sans-serif;
          color: #0B1F3A;
          background: #F5F8FF;
        }

        /* ── HERO ── */
        .about-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 96px 24px 108px;
          text-align: center;
        }

        .about-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 60% 80% at 80% 10%, rgba(26,115,232,0.35) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 10% 85%, rgba(10,175,184,0.25) 0%, transparent 55%);
          pointer-events: none;
        }

        .about-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .about-hero-inner {
          position: relative; z-index: 1;
          max-width: 640px;
          margin: 0 auto;
        }

        .about-hero-pill {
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
          margin-bottom: 24px;
        }

        .about-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.4rem, 5.5vw, 3.8rem);
          font-weight: 700;
          color: white;
          line-height: 1.1;
          letter-spacing: -0.02em;
          margin-bottom: 16px;
        }

        .about-hero h1 span {
          background: linear-gradient(135deg, #4FC3F7, #0AAFB8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-hero p {
          color: rgba(255,255,255,0.5);
          font-size: 1.05rem;
          font-weight: 300;
          line-height: 1.7;
          max-width: 480px;
          margin: 0 auto;
        }

        /* ── STORY ── */
        .story {
          padding: 88px 24px;
          background: white;
        }

        .story-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 72px;
          align-items: center;
        }

        @media (max-width: 768px) {
          .story-inner { grid-template-columns: 1fr; gap: 40px; }
        }

        .section-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #1A73E8;
          margin-bottom: 12px;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.9rem, 3.5vw, 2.6rem);
          font-weight: 700;
          color: #0B1F3A;
          letter-spacing: -0.02em;
          line-height: 1.15;
          margin-bottom: 20px;
        }

        .story-text p {
          font-size: 0.92rem;
          color: #6B7A8D;
          line-height: 1.8;
          font-weight: 300;
          margin-bottom: 14px;
        }

        .story-text p:last-child { margin-bottom: 0; }

        .story-visual {
          background: #080F1E;
          border-radius: 20px;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .story-visual-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 70% 70% at 30% 30%, rgba(10,175,184,0.35) 0%, transparent 60%),
            radial-gradient(ellipse 60% 60% at 80% 80%, rgba(26,115,232,0.3) 0%, transparent 60%);
        }

        .story-visual-inner {
          position: relative; z-index: 1;
          text-align: center;
        }

        .story-visual-icon {
          width: 56px;
          height: 56px;
          display: block;
          margin-bottom: 12px;
          color: white;
        }

        .story-visual-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          font-weight: 600;
          color: white;
        }

        .story-visual-sub {
          font-size: 0.82rem;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
          margin-top: 4px;
        }

        /* ── TIMELINE ── */
        .timeline-section {
          padding: 80px 24px;
          background: #F5F8FF;
        }

        .timeline-section-inner {
          max-width: 900px;
          margin: 0 auto;
        }

        .timeline-section .section-label,
        .timeline-section .section-title {
          text-align: center;
        }

        .timeline-section .section-title {
          margin-bottom: 52px;
        }

        .timeline {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 80px;
          top: 0; bottom: 0;
          width: 1.5px;
          background: linear-gradient(180deg, #1A73E8, #0AAFB8, transparent);
        }

        @media (max-width: 600px) {
          .timeline::before { left: 20px; }
        }

        .timeline-item {
          display: grid;
          grid-template-columns: 80px 1fr;
          gap: 0 32px;
          margin-bottom: 40px;
          position: relative;
        }

        @media (max-width: 600px) {
          .timeline-item { grid-template-columns: 20px 1fr; gap: 0 20px; }
        }

        .timeline-year {
          text-align: right;
          padding-top: 3px;
          position: relative;
        }

        .timeline-year span {
          font-family: 'Playfair Display', serif;
          font-size: 0.82rem;
          font-weight: 600;
          color: #1A73E8;
        }

        .timeline-dot {
          position: absolute;
          right: -6.75px;
          top: 7px;
          width: 13px; height: 13px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 50%;
          border: 2.5px solid #F5F8FF;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.2);
        }

        .timeline-body {
          padding-bottom: 8px;
          padding-top: 1px;
        }

        .timeline-body h4 {
          font-size: 0.95rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 4px;
        }

        .timeline-body p {
          font-size: 0.85rem;
          color: #6B7A8D;
          line-height: 1.65;
          font-weight: 300;
        }

        /* ── VALUES ── */
        .values {
          padding: 80px 24px;
          background: white;
        }

        .values-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        .values .section-label,
        .values .section-title {
          text-align: center;
        }

        .values .section-title { margin-bottom: 48px; }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
        }

        .value-card {
          border-radius: 16px;
          padding: 32px 26px;
          border: 1px solid #E2E9F5;
          transition: all 0.28s ease;
          position: relative;
          overflow: hidden;
        }

        .value-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          opacity: 0;
          transition: opacity 0.28s;
        }

        .value-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(11,31,58,0.09);
          border-color: transparent;
        }

        .value-card:hover::after { opacity: 1; }

        .value-icon {
          width: 52px; height: 52px;
          border-radius: 13px;
          background: rgba(255,255,255,0.8);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem;
          margin-bottom: 18px;
        }

        .value-icon svg {
          width: 24px;
          height: 24px;
        }

        .value-card h3 {
          font-size: 1.05rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 8px;
        }

        .value-card p {
          font-size: 0.85rem;
          color: #6B7A8D;
          line-height: 1.65;
          font-weight: 300;
        }

        /* ── STATS ── */
        .stats {
          background: #080F1E;
          padding: 72px 24px;
          position: relative;
          overflow: hidden;
        }

        .stats-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 50% 100% at 100% 50%, rgba(10,175,184,0.2) 0%, transparent 55%),
            radial-gradient(ellipse 40% 80% at 0% 50%, rgba(26,115,232,0.2) 0%, transparent 55%);
          pointer-events: none;
        }

        .stats-inner {
          position: relative; z-index: 1;
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          text-align: center;
        }

        @media (max-width: 640px) {
          .stats-inner { grid-template-columns: repeat(2, 1fr); }
        }

        .stat-item {}

        .stat-value {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 700;
          color: white;
          line-height: 1;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.38);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 500;
        }

        .stat-divider {
          width: 28px; height: 2px;
          background: linear-gradient(90deg, #1A73E8, #0AAFB8);
          border-radius: 2px;
          margin: 10px auto;
        }

        /* ── TEAM ── */
        .team {
          padding: 80px 24px;
          background: #F5F8FF;
        }

        .team-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        .team .section-label,
        .team .section-title {
          text-align: center;
        }

        .team .section-title { margin-bottom: 48px; }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .team-card {
          background: white;
          border-radius: 16px;
          border: 1.5px solid #E2E9F5;
          padding: 28px 20px;
          text-align: center;
          transition: all 0.25s;
        }

        .team-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 48px rgba(11,31,58,0.1);
          border-color: transparent;
        }

        .team-avatar {
          width: 72px; height: 72px;
          border-radius: 50%;
          margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          font-weight: 700;
          color: white;
          font-family: 'Playfair Display', serif;
        }

        .team-card h3 {
          font-size: 0.97rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 4px;
        }

        .team-card p {
          font-size: 0.8rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        /* ── CTA ── */
        .about-cta {
          padding: 88px 24px;
          background: white;
          text-align: center;
        }

        .about-cta h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.9rem, 4vw, 2.8rem);
          font-weight: 700;
          color: #0B1F3A;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }

        .about-cta p {
          font-size: 0.95rem;
          color: #6B7A8D;
          font-weight: 300;
          max-width: 480px;
          margin: 0 auto 36px;
          line-height: 1.7;
        }

        .about-cta-btns {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-cta-primary {
          padding: 14px 32px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.95rem;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.25s;
          box-shadow: 0 6px 20px rgba(26,115,232,0.35);
        }

        .btn-cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(26,115,232,0.5);
        }

        .btn-cta-ghost {
          padding: 13px 32px;
          background: transparent;
          color: #1A73E8;
          font-weight: 600;
          font-size: 0.95rem;
          border: 1.5px solid #C5D8F7;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.25s;
        }

        .btn-cta-ghost:hover {
          background: rgba(26,115,232,0.07);
          border-color: #1A73E8;
          transform: translateY(-2px);
        }
      `}</style>

      <div className="about-page">
        {/* ── HERO ── */}
        <section className="about-hero">
          <div className="about-hero-bg" />
          <div className="about-hero-grid" />
          <div className="about-hero-inner">
            <div className="about-hero-pill">Notre histoire</div>
            <h1>
              Votre santé,
              <br />
              <span>notre mission</span>
            </h1>
            <p>
              Depuis 2024, nous œuvrons à rendre l&apos;accès aux produits et au
              conseil client simple, sécurisé et accessible à tous.
            </p>
          </div>
        </section>

        {/* ── STORY ── */}
        <section className="story">
          <div className="story-inner">
            <div className="story-text">
              <p className="section-label">Qui sommes-nous</p>
              <h2 className="section-title">
                Nés d&apos;une conviction : la santé est un droit
              </h2>
              <p>
                AfriMarket a été fondée en 2024 par une équipe de conseillers et
                d&apos;ingénieurs convaincus qu&apos;acheter ses produits en ligne
                devrait être aussi simple que faire ses courses — et aussi sûr
                que chez son conseiller de quartier.
              </p>
              <p>
                Nous avons créé une plateforme intuitive, concue selon des standards qualite stricts, qui
                met la rigueur client au service de la simplicité
                numérique. Chaque produit est vérifié, chaque commande tracée,
                chaque client respecté.
              </p>
              <p>
                Aujourd&apos;hui, plus de 50 000 familles nous font confiance à
                travers la France, avec un taux de satisfaction de 98 %.
              </p>
            </div>
            <div className="story-visual">
              <div className="story-visual-bg" />
              <div className="story-visual-inner">
                <ShoppingCart className="story-visual-icon" />
                <div className="story-visual-text">AfriMarket</div>
                <div className="story-visual-sub">
                  Fondée en 2024 · Paris, France
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TIMELINE ── */}
        <section className="timeline-section">
          <div className="timeline-section-inner">
            <p className="section-label">Notre parcours</p>
            <h2 className="section-title">
              Une croissance construite pas à pas
            </h2>
            <div className="timeline">
              {timeline.map((item, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-year">
                    <span>{item.year}</span>
                    <div className="timeline-dot" />
                  </div>
                  <div className="timeline-body">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── VALUES ── */}
        <section className="values">
          <div className="values-inner">
            <p className="section-label">Ce qui nous guide</p>
            <h2 className="section-title">Nos valeurs fondamentales</h2>
            <div className="values-grid">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="value-card"
                  style={
                    {
                      background: v.color,
                      "--card-accent": v.accent,
                    } as React.CSSProperties
                  }
                >
                  <div className="value-icon">
                    <v.icon />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <section className="stats">
          <div className="stats-bg" />
          <div className="stats-inner">
            {stats.map((s) => (
              <div key={s.label} className="stat-item">
                <div className="stat-value">{s.value}</div>
                <div className="stat-divider" />
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TEAM ── */}
        <section className="team">
          <div className="team-inner">
            <p className="section-label">Les visages derrière AfriMarket</p>
            <h2 className="section-title">Notre équipe</h2>
            <div className="team-grid">
              {team.map((member) => (
                <div key={member.name} className="team-card">
                  <div
                    className="team-avatar"
                    style={{
                      background: `linear-gradient(135deg, ${member.grad[0]}, ${member.grad[1]})`,
                    }}
                  >
                    {member.initial}
                  </div>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="about-cta">
          <h2>Rejoignez la communauté AfriMarket</h2>
          <p>
            Découvrez comment AfriMarket peut transformer votre façon de prendre
            soin de vous et de vos proches.
          </p>
          <div className="about-cta-btns">
            <Link href="/register" className="btn-cta-primary">
              Créer un compte gratuit →
            </Link>
            <Link href="/products" className="btn-cta-ghost">
              Voir nos produits
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
