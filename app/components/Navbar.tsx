"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import { useSession } from "next-auth/react";

const navLinks = [
  { label: "Produits", href: "/products" },
  { label: "Catégories", href: "/categories" },
  { label: "À propos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { status } = useSession();
  const cartCount = 0; // replace with real cart state
  const isAuthenticated = status === "authenticated";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change (basic)
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@300;400;500;600&display=swap');

        .navbar {
          position: sticky;
          top: 0;
          z-index: 50;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(8, 15, 30, 0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.3);
        }

        .navbar.top {
          background: #080F1E;
        }

        .navbar-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        /* Logo */
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .navbar-logo-icon {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
        }

        .navbar-logo-icon svg {
          width: 18px;
          height: 18px;
          color: white;
        }

        .navbar-logo-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          font-weight: 600;
          color: white;
          letter-spacing: -0.01em;
        }

        /* Desktop links */
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 2px;
          flex: 1;
          justify-content: center;
        }

        @media (max-width: 767px) {
          .navbar-links { display: none; }
          .navbar-search { display: none; }
        }

        .navbar-link {
          padding: 7px 14px;
          font-size: 0.88rem;
          font-weight: 400;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.18s;
          letter-spacing: 0.01em;
        }

        .navbar-link:hover {
          color: white;
          background: rgba(255,255,255,0.07);
        }

        /* Search */
        .navbar-search {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 9px;
          padding: 7px 14px;
          cursor: pointer;
          transition: all 0.2s;
          min-width: 160px;
        }

        .navbar-search:hover {
          background: rgba(255,255,255,0.11);
          border-color: rgba(255,255,255,0.18);
        }

        .navbar-search svg {
          color: rgba(255,255,255,0.35);
          flex-shrink: 0;
        }

        .navbar-search span {
          font-size: 0.82rem;
          color: rgba(255,255,255,0.3);
          font-weight: 300;
        }

        /* Actions */
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        /* Icon buttons */
        .icon-btn {
          position: relative;
          width: 38px; height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.09);
          color: rgba(255,255,255,0.65);
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
        }

        .icon-btn:hover {
          background: rgba(255,255,255,0.12);
          color: white;
          border-color: rgba(255,255,255,0.18);
        }

        .icon-btn svg {
          width: 18px; height: 18px;
        }

        .cart-badge {
          position: absolute;
          top: -5px; right: -5px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-size: 10px;
          font-weight: 700;
          width: 18px; height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #080F1E;
        }

        /* Login button */
        .btn-login {
          padding: 8px 18px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.85rem;
          border-radius: 9px;
          text-decoration: none;
          transition: all 0.22s;
          box-shadow: 0 4px 14px rgba(26,115,232,0.35);
          letter-spacing: 0.01em;
          white-space: nowrap;
        }

        .btn-login:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 22px rgba(26,115,232,0.5);
        }

        /* Hamburger */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.09);
          transition: background 0.2s;
        }

        @media (max-width: 767px) {
          .hamburger { display: flex; }
        }

        .hamburger:hover {
          background: rgba(255,255,255,0.11);
        }

        .ham-line {
          width: 18px; height: 1.5px;
          background: rgba(255,255,255,0.7);
          border-radius: 2px;
          transition: all 0.25s ease;
          transform-origin: center;
        }

        .hamburger.open .ham-line:nth-child(1) {
          transform: translateY(6.5px) rotate(45deg);
        }
        .hamburger.open .ham-line:nth-child(2) {
          opacity: 0; transform: scaleX(0);
        }
        .hamburger.open .ham-line:nth-child(3) {
          transform: translateY(-6.5px) rotate(-45deg);
        }

        /* Mobile drawer */
        .mobile-menu {
          overflow: hidden;
          transition: max-height 0.35s ease, opacity 0.25s ease;
          max-height: 0;
          opacity: 0;
        }

        .mobile-menu.open {
          max-height: 400px;
          opacity: 1;
        }

        .mobile-menu-inner {
          background: #0D1527;
          border-top: 1px solid rgba(255,255,255,0.07);
          padding: 12px 24px 20px;
        }

        .mobile-link {
          display: flex;
          align-items: center;
          padding: 12px 0;
          font-size: 0.95rem;
          font-weight: 400;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: color 0.18s;
          gap: 10px;
        }

        .mobile-link:last-of-type {
          border-bottom: none;
        }

        .mobile-link:hover {
          color: white;
        }

        .mobile-link-arrow {
          margin-left: auto;
          opacity: 0.3;
          font-size: 0.8rem;
        }

        .mobile-login {
          display: block;
          margin-top: 16px;
          padding: 12px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          font-weight: 600;
          font-size: 0.92rem;
          border-radius: 10px;
          text-align: center;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(26,115,232,0.35);
        }
      `}</style>

      <nav className={`navbar ${scrolled ? "scrolled" : "top"}`}>
        <div className="navbar-inner">

          {/* Logo */}
          <Link href="/" className="navbar-logo" onClick={closeMenu}>
            <div className="navbar-logo-icon">
              <ShoppingCart />
            </div>
            <span className="navbar-logo-text">AfriMarket</span>
          </Link>

          {/* Desktop nav links */}
          <div className="navbar-links">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="navbar-link">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Search bar */}
          <div className="navbar-search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <span>Rechercher…</span>
          </div>

          {/* Actions */}
          <div className="navbar-actions">
            {/* Cart */}
            <Link href="/cart" className="icon-btn">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount >= 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>

            {/* Account (authenticated only) */}
            {isAuthenticated ? (
              <Link href="/account" className="icon-btn" aria-label="Mon compte">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </Link>
            ) : null}

            {/* Login (desktop, unauthenticated only) */}
            {!isAuthenticated ? (
              <Link href="/login" className="btn-login">
                Connexion
              </Link>
            ) : null}

            {/* Hamburger */}
            <button
              className={`hamburger ${isOpen ? "open" : ""}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menu"
            >
              <span className="ham-line" />
              <span className="ham-line" />
              <span className="ham-line" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
          <div className="mobile-menu-inner">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="mobile-link" onClick={closeMenu}>
                {l.label}
                <span className="mobile-link-arrow">→</span>
              </Link>
            ))}
            {!isAuthenticated ? (
              <Link href="/login" className="mobile-login" onClick={closeMenu}>
                Se connecter
              </Link>
            ) : (
              <Link href="/account" className="mobile-login" onClick={closeMenu}>
                Mon compte
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
