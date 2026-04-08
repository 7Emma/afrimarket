"use client";

import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ShoppingCart, Truck, UserCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isJustRegistered, setIsJustRegistered] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const registered = params.get("registered");
    setIsJustRegistered(registered === "true" || registered === "verify");

    // Pré-remplir l'email s'il a été mémorisé
    const rememberedEmail = localStorage.getItem(
      "afrimarket_remembered_email",
    );
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRemember(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Email ou mot de passe incorrect.");
        return;
      }

      if (remember) {
        localStorage.setItem("afrimarket_remembered_email", email);
      } else {
        localStorage.removeItem("afrimarket_remembered_email");
      }

      router.push("/dashboard");
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .login-page {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #080F1E;
        }

        @media (max-width: 900px) {
          .login-page { grid-template-columns: 1fr; }
          .login-left { display: none; }
        }

        /* ── LEFT PANEL ── */
        .login-left {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
        }

        .login-left-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 30% 20%, rgba(26,115,232,0.4) 0%, transparent 60%),
            radial-gradient(ellipse 60% 70% at 80% 80%, rgba(10,175,184,0.3) 0%, transparent 60%);
        }

        .login-left-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .login-left-content {
          position: relative;
          z-index: 1;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .login-left-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          position: relative;
          z-index: 1;
        }

        .login-left-logo-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
        }

        .login-left-logo-icon svg {
          width: 18px;
          height: 18px;
          color: white;
        }

        .login-left-logo-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.25rem;
          font-weight: 600;
          color: white;
        }

        .login-left h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 700;
          color: white;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin-bottom: 16px;
        }

        .login-left h2 span {
          background: linear-gradient(135deg, #4FC3F7, #0AAFB8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .login-left p {
          color: rgba(255,255,255,0.5);
          font-size: 0.92rem;
          line-height: 1.7;
          font-weight: 300;
          max-width: 320px;
          margin-bottom: 40px;
        }

        .trust-items {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .trust-dot {
          width: 36px; height: 36px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          flex-shrink: 0;
        }

        .trust-dot svg {
          width: 16px;
          height: 16px;
          color: #7DBFFF;
        }

        .trust-item span {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.5);
          font-weight: 300;
        }

        .trust-item strong {
          display: block;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.8);
          font-weight: 500;
          margin-bottom: 1px;
        }

        .login-left-footer {
          position: relative;
          z-index: 1;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.2);
        }

        /* ── RIGHT PANEL ── */
        .login-right {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 32px;
          background: #F5F8FF;
          position: relative;
        }

        .login-form-wrap {
          width: 100%;
          max-width: 420px;
        }

        .login-form-header {
          margin-bottom: 32px;
        }

        .login-form-header h1 {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #0B1F3A;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
        }

        .login-form-header p {
          font-size: 0.88rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .login-success {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #EDFFF5;
          border: 1px solid #B7EACD;
          color: #0D9E6E;
          font-size: 0.85rem;
          padding: 12px 14px;
          border-radius: 10px;
          margin-bottom: 20px;
        }

        /* Error */
        .login-error {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #FFF0F0;
          border: 1px solid #FFCDD2;
          color: #C62828;
          font-size: 0.85rem;
          padding: 12px 14px;
          border-radius: 10px;
          margin-bottom: 20px;
        }

        /* Form */
        .form-group {
          margin-bottom: 18px;
        }

        .form-label {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 7px;
          letter-spacing: 0.01em;
        }

        .form-input-wrap {
          position: relative;
        }

        .form-input {
          width: 100%;
          padding: 12px 16px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem;
          font-weight: 400;
          color: #0B1F3A;
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 10px;
          outline: none;
          transition: all 0.2s;
        }

        .form-input::placeholder {
          color: #B0BAC9;
          font-weight: 300;
        }

        .form-input:focus {
          border-color: #1A73E8;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.12);
        }

        .form-input.has-icon {
          padding-right: 44px;
        }

        .form-input-icon {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #B0BAC9;
          cursor: pointer;
          transition: color 0.2s;
          background: none;
          border: none;
          padding: 2px;
          display: flex;
          align-items: center;
        }

        .form-input-icon:hover {
          color: #1A73E8;
        }

        /* Remember / Forgot */
        .form-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          margin-top: -4px;
        }

        .checkbox-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .checkbox-wrap input[type="checkbox"] {
          width: 15px; height: 15px;
          accent-color: #1A73E8;
          cursor: pointer;
        }

        .checkbox-wrap span {
          font-size: 0.83rem;
          color: #6B7A8D;
          font-weight: 400;
        }

        .forgot-link {
          font-size: 0.83rem;
          font-weight: 500;
          color: #1A73E8;
          text-decoration: none;
          transition: color 0.18s;
        }

        .forgot-link:hover {
          color: #0D5BB5;
          text-decoration: underline;
        }

        /* Submit button */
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
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          letter-spacing: 0.01em;
        }

        .btn-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(26,115,232,0.5);
        }

        .btn-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Divider */
        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 20px 0;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: #E2E9F5;
        }

        .divider span {
          font-size: 0.78rem;
          color: #B0BAC9;
          font-weight: 400;
          white-space: nowrap;
        }

        /* Register link */
        .login-register {
          text-align: center;
          font-size: 0.85rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .login-register a {
          color: #1A73E8;
          font-weight: 600;
          text-decoration: none;
        }

        .login-register a:hover {
          text-decoration: underline;
        }

        /* Demo box */
        .demo-box {
          margin-top: 24px;
          background: white;
          border: 1.5px dashed #C5D8F7;
          border-radius: 12px;
          padding: 16px 18px;
        }

        .demo-box-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .demo-box-header h3 {
          font-size: 0.82rem;
          font-weight: 600;
          color: #0B1F3A;
        }

        .demo-badge {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: rgba(26,115,232,0.1);
          color: #1A73E8;
          padding: 2px 8px;
          border-radius: 100px;
        }

        .demo-creds {
          display: flex;
          flex-direction: column;
          gap: 5px;
          margin-bottom: 12px;
        }

        .demo-creds p {
          font-size: 0.81rem;
          color: #6B7A8D;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .demo-creds code {
          background: #F5F8FF;
          border: 1px solid #E2E9F5;
          color: #0B1F3A;
          font-size: 0.8rem;
          padding: 2px 8px;
          border-radius: 5px;
          font-family: monospace;
        }

        .btn-fill-demo {
          width: 100%;
          padding: 9px;
          background: transparent;
          border: 1.5px solid #C5D8F7;
          color: #1A73E8;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-fill-demo:hover {
          background: rgba(26,115,232,0.07);
          border-color: #1A73E8;
        }
      `}</style>

      <div className="login-page">
        {/* ── LEFT PANEL ── */}
        <div className="login-left">
          <div className="login-left-bg" />
          <div className="login-left-grid" />

          <Link href="/" className="login-left-logo">
            <div className="login-left-logo-icon">
              <ShoppingCart />
            </div>
            <span className="login-left-logo-text">AfriMarket</span>
          </Link>

          <div className="login-left-content">
            <h2>
              Votre santé,
              <br />
              <span>entre de bonnes mains.</span>
            </h2>
            <p>
              Accédez à vos commandes, suivez vos commandes et bénéficiez des
              conseils de nos conseillers certifiés.
            </p>
            <div className="trust-items">
              {[
                {
                  icon: Truck,
                  title: "Livraison 24h",
                  desc: "Partout en France",
                },
                {
                  icon: UserCheck,
                  title: "Experts qualifiés",
                  desc: "Disponibles 7j/7",
                },
                {
                  icon: Lock,
                  title: "Données sécurisées",
                  desc: "Chiffrement SSL & RGPD",
                },
              ].map((t) => (
                <div key={t.title} className="trust-item">
                  <div className="trust-dot">
                    <t.icon />
                  </div>
                  <div>
                    <strong>{t.title}</strong>
                    <span>{t.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="login-left-footer">
            © 2024 AfriMarket — Qualité vérifiée
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="login-right">
          <div className="login-form-wrap">
            <div className="login-form-header">
              <h1>Connexion</h1>
              <p>
                Bienvenue ! Entrez vos identifiants pour accéder à votre compte.
              </p>
            </div>

            {isJustRegistered && (
              <div className="login-success">
                Compte créé. Vérifiez votre email (MailHog) avant de vous connecter.
              </div>
            )}

            {error && (
              <div className="login-error">
                <span>Erreur</span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Adresse email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="form-input"
                  placeholder="vous@exemple.com"
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Mot de passe</label>
                <div className="form-input-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="form-input has-icon"
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="form-input-icon"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Masquer" : "Afficher"}
                  >
                    {showPassword ? (
                      <svg
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="form-meta">
                <label className="checkbox-wrap">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Se souvenir de moi</span>
                </label>
                <Link href="/forgot-password" className="forgot-link">
                  Mot de passe oublié ?
                </Link>
              </div>

              <button type="submit" disabled={loading} className="btn-submit">
                {loading ? (
                  <>
                    <div className="spinner" /> Connexion…
                  </>
                ) : (
                  "Se connecter →"
                )}
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span>Pas encore de compte ?</span>
              <div className="divider-line" />
            </div>

            <p className="login-register">
              <Link href="/register">Créer un compte gratuitement</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
