"use client";

import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Renseigne ton email pour continuer.");
      return;
    }
    
    setError("");
    setLoading(true);
    
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        try {
          const data = await res.json();
          setError(data.error || "Une erreur est survenue.");
        } catch {
          setError("Une erreur est survenue.");
        }
        return;
      }

      setStep(2);
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError("Le code de verification est requis.");
      return;
    }
    setError("");
    setStep(3);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      setError("Remplis les deux champs mot de passe.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Les deux mots de passe doivent etre identiques.");
      return;
    }
    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, newPassword: password }),
      });

      if (!res.ok) {
        try {
          const data = await res.json();
          setError(data.error || "Une erreur est survenue.");
        } catch {
          setError("Une erreur est survenue.");
        }
        return;
      }

      setSuccess(true);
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

        .fp-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .fp-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 74px 24px 96px;
        }

        .fp-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 58% 82% at 84% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 46% 62% at 12% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
        }

        .fp-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .fp-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
        }

        .fp-pill {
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

        .fp-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.1rem, 4.2vw, 3rem);
          color: white;
          line-height: 1.08;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
        }

        .fp-hero p {
          color: rgba(255,255,255,0.48);
          max-width: 650px;
          line-height: 1.7;
          font-size: 0.95rem;
        }

        .fp-main {
          flex: 1;
          display: grid;
          place-items: start center;
          margin-top: -36px;
          padding: 0 24px 70px;
          position: relative;
          z-index: 2;
        }

        .fp-card {
          width: 100%;
          max-width: 480px;
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 22px;
        }

        .fp-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .fp-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.45rem;
          color: #0B1F3A;
        }

        .fp-step {
          font-size: 0.76rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #8093AA;
          font-weight: 600;
        }

        .fp-alert {
          margin-bottom: 12px;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 0.86rem;
          line-height: 1.5;
        }

        .fp-alert.error {
          background: #FFF4F3;
          border: 1px solid #F4D4D2;
          color: #A53B34;
        }

        .fp-alert.success {
          background: #F2FBF6;
          border: 1px solid #CDEED9;
          color: #0E7D4C;
        }

        .fp-form { display: grid; gap: 12px; }

        .fp-field {
          display: grid;
          gap: 6px;
        }

        .fp-field label {
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #8CA0B6;
          font-weight: 600;
        }

        .fp-field input {
          width: 100%;
          border: 1.5px solid #DFE9F6;
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 0.9rem;
          color: #21435E;
          background: #FAFCFF;
          outline: none;
        }

        .fp-help {
          color: #637A94;
          font-size: 0.84rem;
          line-height: 1.6;
        }

        .fp-actions {
          display: grid;
          gap: 8px;
          margin-top: 4px;
        }

        .fp-btn {
          width: 100%;
          border: none;
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
        }

        .fp-btn.primary {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
        }

        .fp-btn.ghost {
          border: 1px solid #D2E1F6;
          background: #F8FBFF;
          color: #23405B;
        }

        .fp-footer {
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #ECF2FA;
          text-align: center;
          color: #637A94;
          font-size: 0.84rem;
        }

        .fp-footer a {
          color: #1A73E8;
          text-decoration: none;
          font-weight: 600;
        }
      `}</style>

      <div className="fp-page">
        <section className="fp-hero">
          <div className="fp-hero-bg" />
          <div className="fp-hero-grid" />
          <div className="fp-hero-inner">
            <span className="fp-pill">Authentification</span>
            <h1>Mot de passe oublie</h1>
            <p>
              Recuperation en trois etapes: verification email, code de controle, puis definition du nouveau mot de passe.
            </p>
          </div>
        </section>

        <main className="fp-main">
          <div className="fp-card">
            <div className="fp-top">
              <h2 className="fp-title">Reinitialisation</h2>
              <span className="fp-step">Etape {step}/3</span>
            </div>

            {error && <div className="fp-alert error">{error}</div>}

            {success ? (
              <>
                <div className="fp-alert success">
                  Mot de passe reinitialise avec succes. Tu peux maintenant te connecter.
                </div>
                <div className="fp-actions">
                  <Link href="/login" className="fp-btn primary" style={{ textAlign: "center", textDecoration: "none" }}>
                    Aller a la connexion
                  </Link>
                </div>
              </>
            ) : (
              <>
                {step === 1 && (
                   <form onSubmit={handleEmailSubmit} className="fp-form">
                     <div className="fp-field">
                       <label>Email</label>
                       <input
                         type="email"
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         placeholder="vous@exemple.com"
                         disabled={loading}
                       />
                     </div>
                     <p className="fp-help">
                       Entre l email associe a ton compte. Un code a usage unique sera envoye.
                     </p>
                     <div className="fp-actions">
                       <button type="submit" disabled={loading} className="fp-btn primary">
                         {loading ? "Envoi en cours..." : "Envoyer le code"}
                       </button>
                     </div>
                   </form>
                 )}

                {step === 2 && (
                  <form onSubmit={handleCodeSubmit} className="fp-form">
                    <div className="fp-field">
                      <label>Code de verification</label>
                      <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        maxLength={6}
                        placeholder="XXXXXX"
                      />
                    </div>
                    <p className="fp-help">Code envoye a {email}.</p>
                    <div className="fp-actions">
                      <button type="submit" className="fp-btn primary">Verifier le code</button>
                      <button type="button" className="fp-btn ghost" onClick={() => setStep(1)}>Retour</button>
                    </div>
                  </form>
                )}

                {step === 3 && (
                   <form onSubmit={handleResetPassword} className="fp-form">
                     <div className="fp-field">
                       <label>Nouveau mot de passe</label>
                       <input
                         type="password"
                         value={password}
                         onChange={(e) => setPassword(e.target.value)}
                         placeholder="********"
                         disabled={loading}
                       />
                     </div>
                     <div className="fp-field">
                       <label>Confirmer le mot de passe</label>
                       <input
                         type="password"
                         value={confirmPassword}
                         onChange={(e) => setConfirmPassword(e.target.value)}
                         placeholder="********"
                         disabled={loading}
                       />
                     </div>
                     <div className="fp-actions">
                       <button type="submit" disabled={loading} className="fp-btn primary">
                         {loading ? "Réinitialisation..." : "Réinitialiser le mot de passe"}
                       </button>
                       <button type="button" disabled={loading} className="fp-btn ghost" onClick={() => setStep(2)}>Retour</button>
                     </div>
                   </form>
                 )}
              </>
            )}

            <div className="fp-footer">
              Tu te souviens de ton mot de passe ? <Link href="/login">Connexion</Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
