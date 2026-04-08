import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Headset,
  Instagram,
  Linkedin,
  ShieldCheck,
  ShoppingCart,
  Twitter,
} from "lucide-react";

const links = {
  produits: [
    { label: "Tous les produits", href: "/products" },
    { label: "Catégories", href: "/categories" },
    { label: "Promotions", href: "/promotions" },
    { label: "Nouveautés", href: "/nouveautes" },
  ],
  support: [
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Livraison", href: "/shipping" },
    { label: "Retours", href: "/returns" },
  ],
  legal: [
    { label: "Conditions d'utilisation", href: "/terms" },
    { label: "Confidentialité", href: "/privacy" },
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Cookies", href: "/cookies" },
  ],
};

const paymentMethods = [
  {
    name: "Visa",
    logo: "https://thumbs.dreamstime.com/b/logo-de-visa-imprim%C3%A9-sur-le-papier-128373485.jpg?w=992",
  },
  {
    name: "Mastercard",
    logo: "https://www.upafrica.media/wp-content/uploads/2025/12/MClogo-c823e495c5cf455c89ddfb0e17fc7978.jpg",
  },
  {
    name: "Stripe",
    logo: "https://i0.wp.com/www.frenchweb.fr/wp-content/uploads/2023/02/LOGO-850-stripe.png?w=850&ssl=1",
  },
  {
    name: "PayPal",
    logo: "https://www.top-bank.ch/images/logo_540/xpaypal.png.pagespeed.ic.v3xvdGfENS.webp",
  },
];

const socialLinks = [
  { Icon: Twitter, href: "#", label: "X" },
  { Icon: Facebook, href: "#", label: "Facebook" },
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@300;400;500&display=swap');

        .footer {
          background: #080F1E;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .footer-glow {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(26,115,232,0.6), rgba(10,175,184,0.4), transparent);
        }

        .footer-top {
          padding: 64px 24px 48px;
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1fr;
          gap: 48px;
        }

        @media (max-width: 768px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 36px;
          }
          .footer-brand {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 480px) {
          .footer-top {
            grid-template-columns: 1fr;
          }
        }

        /* Brand column */
        .footer-brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
          text-decoration: none;
        }

        .footer-logo-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
        }

        .footer-logo-icon svg {
          width: 18px;
          height: 18px;
          color: white;
        }

        .footer-logo-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          font-weight: 600;
          color: white;
        }

        .footer-brand-desc {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.38);
          line-height: 1.7;
          font-weight: 300;
          margin-bottom: 24px;
          max-width: 260px;
        }

        /* Contact badge */
        .footer-contact-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(26,115,232,0.1);
          border: 1px solid rgba(26,115,232,0.22);
          border-radius: 10px;
          padding: 12px 16px;
          margin-bottom: 24px;
          text-decoration: none;
          transition: background 0.2s;
        }

        .footer-contact-badge:hover {
          background: rgba(26,115,232,0.18);
        }

        .footer-contact-badge-icon {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          flex-shrink: 0;
        }

        .footer-contact-badge-icon svg {
          width: 16px;
          height: 16px;
          color: white;
        }

        .footer-contact-badge-text strong {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: white;
        }

        .footer-contact-badge-text span {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
        }

        /* Social icons */
        .footer-socials {
          display: flex;
          gap: 10px;
        }

        .social-btn {
          width: 34px; height: 34px;
          border-radius: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.09);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          color: white;
        }

        .social-btn svg {
          width: 15px;
          height: 15px;
          stroke-width: 2;
        }

        .social-btn:hover {
          background: rgba(26,115,232,0.25);
          border-color: rgba(26,115,232,0.4);
          transform: translateY(-2px);
        }

        /* Link columns */
        .footer-col h4 {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-bottom: 20px;
        }

        .footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-col a {
          font-size: 0.87rem;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          font-weight: 300;
          transition: color 0.18s;
          display: inline-flex;
          align-items: center;
          gap: 0;
        }

        .footer-col a:hover {
          color: white;
        }

        /* Bottom bar */
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.07);
          padding: 20px 24px;
        }

        .footer-bottom-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .footer-bottom-left {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .footer-copyright {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.25);
          font-weight: 300;
        }

        .footer-ansm {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.25);
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 4px 10px;
          border-radius: 6px;
        }

        .footer-ansm svg {
          width: 14px;
          height: 14px;
          color: #59d39b;
        }

        .footer-payments {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .payment-tag {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 6px;
          padding: 4px 10px;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.35);
          font-weight: 500;
        }

        .payment-logo {
          width: 42px;
          height: 26px;
          border-radius: 6px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.09);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 4px;
        }

        .payment-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: brightness(0.96);
        }
      `}</style>

      <footer className="footer">
        <div className="footer-glow" />

        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <Link href="/" className="footer-brand-logo">
              <div className="footer-logo-icon">
                <ShoppingCart />
              </div>
              <span className="footer-logo-text">AfriMarket</span>
            </Link>
            <p className="footer-brand-desc">
              Votre supermarché en ligne moderne, au service des courses du
              quotidien depuis 2024. Service fiable, livraison rapide.
            </p>
            <Link href="/contact" className="footer-contact-badge">
              <div className="footer-contact-badge-icon">
                <Headset />
              </div>
              <div className="footer-contact-badge-text">
                <strong>Support client disponible</strong>
                <span>Lun – Sam, 9h – 19h</span>
              </div>
            </Link>
            <div className="footer-socials">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="social-btn"
                  aria-label={s.label}
                >
                  <s.Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Produits */}
          <div className="footer-col">
            <h4>Produits</h4>
            <ul>
              {links.produits.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              {links.support.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Légal */}
          <div className="footer-col">
            <h4>Légal</h4>
            <ul>
              {links.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <div className="footer-bottom-left">
              <span className="footer-copyright">
                © 2024 AfriMarket. Tous droits réservés.
              </span>
              <span className="footer-ansm">
                <ShieldCheck />
                Qualité vérifiée
              </span>
            </div>
            <div className="footer-payments">
              {paymentMethods.map((method) => (
                <span
                  key={method.name}
                  className="payment-logo"
                  title={method.name}
                >
                  {method.logo ? (
                    <Image
                      src={method.logo}
                      alt={method.name}
                      width={34}
                      height={18}
                    />
                  ) : (
                    <span className="payment-tag">{method.name}</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
