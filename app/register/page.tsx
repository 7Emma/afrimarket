"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, CircleAlert, CircleCheck, Package, ShoppingCart, Tag } from "lucide-react";
import { normalizeEmail, validateEmail, validatePassword } from "@/app/lib/utils/validation";

type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8 caractères min.", ok: password.length >= 8 },
    { label: "Majuscule", ok: /[A-Z]/.test(password) },
    { label: "Minuscule", ok: /[a-z]/.test(password) },
    { label: "Chiffre", ok: /[0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.ok).length;
  const colors = ["#E2E9F5", "#EF5350", "#FF9800", "#1A73E8", "#0D9E6E"];
  const labels = ["", "Faible", "Moyen", "Bon", "Fort"];

  if (!password) return null;

  return (
    <div className="pwd-strength">
      <div className="pwd-bars">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="pwd-bar"
            style={{ background: i <= score ? colors[score] : "#E2E9F5" }}
          />
        ))}
        <span className="pwd-label" style={{ color: colors[score] }}>
          {labels[score]}
        </span>
      </div>
      <div className="pwd-checks">
        {checks.map((c) => (
          <span key={c.label} className={`pwd-check ${c.ok ? "ok" : ""}`}>
            {c.ok ? "OK" : "·"} {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = normalizeEmail(formData.email);
    const { valid, errors } = validatePassword(formData.password);
    const normalizedName = formData.name.trim();

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    if (!validateEmail(normalizedEmail)) {
      setError("Veuillez saisir une adresse email valide.");
      return;
    }
    if (normalizedName.length < 2) {
      setError("Le nom complet doit contenir au moins 2 caractères.");
      return;
    }
    if (!valid) {
      setError(errors[0] || "Mot de passe invalide.");
      return;
    }
    if (!terms) {
      setError("Vous devez accepter les conditions d'utilisation.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: normalizedName,
          email: normalizedEmail,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
          termsAccepted: terms,
        }),
      });

      if (res.ok) {
        router.push("/login?registered=verify");
      } else {
        try {
          const data = await res.json();
          setError(data.error || data.message || "Une erreur est survenue.");
        } catch {
          setError("Une erreur est survenue.");
        }
      }
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;

  const passwordsMismatch =
    formData.confirmPassword.length > 0 &&
    formData.password !== formData.confirmPassword;

  const goToNextStep = () => {
    setError("");

    if (currentStep === 1) {
      const normalizedEmail = normalizeEmail(formData.email);
      if (formData.name.trim().length < 2) {
        setError("Le nom complet doit contenir au moins 2 caractères.");
        return;
      }
      if (!validateEmail(normalizedEmail)) {
        setError("Veuillez saisir une adresse email valide.");
        return;
      }
    }

    if (currentStep === 2) {
      const { valid, errors } = validatePassword(formData.password);
      if (!valid) {
        setError(errors[0] || "Mot de passe invalide.");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Les mots de passe ne correspondent pas.");
        return;
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const goToPreviousStep = () => {
    setError("");
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .register-page {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #080F1E;
        }

        @media (max-width: 900px) {
          .register-page { grid-template-columns: 1fr; }
          .register-left { display: none; }
        }

        /* ── LEFT PANEL ── */
        .register-left {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
        }

        .register-left-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 70% 60% at 20% 30%, rgba(10,175,184,0.35) 0%, transparent 60%),
            radial-gradient(ellipse 60% 70% at 85% 75%, rgba(26,115,232,0.3) 0%, transparent 60%);
        }

        .register-left-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .register-left-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          position: relative;
          z-index: 1;
        }

        .register-left-logo-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem;
        }

        .register-left-logo-icon svg {
          width: 18px;
          height: 18px;
          color: white;
        }

        .register-left-logo-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.25rem;
          font-weight: 600;
          color: white;
        }

        .register-left-content {
          position: relative;
          z-index: 1;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .register-left h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 700;
          color: white;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
        }

        .register-left h2 span {
          background: linear-gradient(135deg, #4FC3F7, #0AAFB8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .register-left p {
          color: rgba(255,255,255,0.45);
          font-size: 0.9rem;
          line-height: 1.7;
          font-weight: 300;
          max-width: 300px;
          margin-bottom: 40px;
        }

        .perks {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .perk {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .perk-icon {
          width: 38px; height: 38px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem;
          flex-shrink: 0;
        }

        .perk-icon svg {
          width: 16px;
          height: 16px;
          color: #7DBFFF;
        }

        .perk strong {
          display: block;
          font-size: 0.87rem;
          color: rgba(255,255,255,0.8);
          font-weight: 500;
          margin-bottom: 1px;
        }

        .perk span {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.38);
          font-weight: 300;
        }

        .register-left-footer {
          position: relative;
          z-index: 1;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.2);
        }

        /* ── RIGHT PANEL ── */
        .register-right {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 32px;
          background: #F5F8FF;
          overflow-y: auto;
        }

        .register-form-wrap {
          width: 100%;
          max-width: 420px;
        }

        .register-form-header {
          margin-bottom: 28px;
        }

        .register-form-header h1 {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #0B1F3A;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
        }

        .register-form-header p {
          font-size: 0.88rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        /* Steps indicator */
        .steps {
          display: flex;
          align-items: center;
          gap: 0;
          margin-bottom: 28px;
        }

        .step {
          display: flex;
          align-items: center;
          gap: 7px;
          flex: 1;
        }

        .step-dot {
          width: 26px; height: 26px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.72rem;
          font-weight: 700;
          flex-shrink: 0;
          background: #E2E9F5;
          color: #B0BAC9;
          transition: all 0.2s;
        }

        .step.active .step-dot {
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          box-shadow: 0 3px 10px rgba(26,115,232,0.35);
        }

        .step.done .step-dot {
          background: #0D9E6E;
          color: white;
        }

        .step-label {
          font-size: 0.75rem;
          color: #B0BAC9;
          font-weight: 400;
        }

        .step.active .step-label { color: #1A73E8; font-weight: 500; }
        .step.done .step-label { color: #0D9E6E; }

        .step-line {
          flex: 0 0 20px;
          height: 1px;
          background: #E2E9F5;
          margin: 0 4px;
        }

        /* Error */
        .register-error {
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

        .register-error svg {
          width: 16px;
          height: 16px;
          color: #C62828;
        }

        /* Form */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        @media (max-width: 480px) {
          .form-row { grid-template-columns: 1fr; }
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-label {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: #0B1F3A;
          margin-bottom: 7px;
          letter-spacing: 0.01em;
        }

        .form-input-wrap { position: relative; }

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

        .form-input::placeholder { color: #B0BAC9; font-weight: 300; }

        .form-input:focus {
          border-color: #1A73E8;
          box-shadow: 0 0 0 3px rgba(26,115,232,0.12);
        }

        .form-input.valid {
          border-color: #0D9E6E;
          box-shadow: 0 0 0 3px rgba(13,158,110,0.1);
        }

        .form-input.invalid {
          border-color: #EF5350;
          box-shadow: 0 0 0 3px rgba(239,83,80,0.1);
        }

        .form-input.has-icon { padding-right: 44px; }

        .form-input-icon {
          position: absolute;
          right: 13px; top: 50%;
          transform: translateY(-50%);
          color: #B0BAC9;
          cursor: pointer;
          transition: color 0.2s;
          background: none;
          border: none;
          padding: 2px;
          display: flex; align-items: center;
        }

        .form-input-icon:hover { color: #1A73E8; }

        /* Password strength */
        .pwd-strength {
          margin-top: 8px;
        }

        .pwd-bars {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 6px;
        }

        .pwd-bar {
          flex: 1;
          height: 3px;
          border-radius: 2px;
          transition: background 0.3s;
        }

        .pwd-label {
          font-size: 0.75rem;
          font-weight: 600;
          margin-left: 6px;
          min-width: 36px;
          transition: color 0.3s;
        }

        .pwd-checks {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .pwd-check {
          font-size: 0.72rem;
          color: #B0BAC9;
          font-weight: 400;
          transition: color 0.2s;
        }

        .pwd-check.ok {
          color: #0D9E6E;
        }

        /* Terms */
        .terms-wrap {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 20px;
          padding: 14px;
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 10px;
        }

        .terms-wrap input[type="checkbox"] {
          width: 16px; height: 16px;
          flex-shrink: 0;
          margin-top: 1px;
          accent-color: #1A73E8;
          cursor: pointer;
        }

        .terms-wrap label {
          font-size: 0.82rem;
          color: #6B7A8D;
          line-height: 1.55;
          cursor: pointer;
          font-weight: 300;
        }

        .terms-wrap a {
          color: #1A73E8;
          font-weight: 500;
          text-decoration: none;
        }

        .terms-wrap a:hover { text-decoration: underline; }

        /* Submit */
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
          display: flex; align-items: center; justify-content: center;
          gap: 8px;
          letter-spacing: 0.01em;
        }

        .btn-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(26,115,232,0.5);
        }

        .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 6px;
        }

        .btn-secondary {
          width: 100%;
          padding: 13px;
          background: white;
          color: #1A73E8;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          border: 1.5px solid #D8E3F4;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-secondary:hover {
          border-color: #1A73E8;
          background: #F2F7FF;
        }

        .confirm-box {
          margin-bottom: 18px;
          padding: 14px;
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 10px;
        }

        .confirm-line {
          font-size: 0.83rem;
          color: #6B7A8D;
          line-height: 1.55;
        }

        .confirm-line strong {
          color: #0B1F3A;
        }

        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* Divider */
        .divider {
          display: flex; align-items: center; gap: 12px;
          margin: 18px 0;
        }

        .divider-line { flex: 1; height: 1px; background: #E2E9F5; }

        .divider span {
          font-size: 0.78rem;
          color: #B0BAC9;
          white-space: nowrap;
        }

        .login-link {
          text-align: center;
          font-size: 0.85rem;
          color: #6B7A8D;
          font-weight: 300;
        }

        .login-link a {
          color: #1A73E8;
          font-weight: 600;
          text-decoration: none;
        }

        .login-link a:hover { text-decoration: underline; }
      `}</style>

      <div className="register-page">
        {/* ── LEFT PANEL ── */}
        <div className="register-left">
          <div className="register-left-bg" />
          <div className="register-left-grid" />

          <Link href="/" className="register-left-logo">
            <div className="register-left-logo-icon">
              <ShoppingCart />
            </div>
            <span className="register-left-logo-text">AfriMarket</span>
          </Link>

          <div className="register-left-content">
            <h2>
              Rejoignez
              <br />
              <span>AfriMarket</span>
            </h2>
            <p>
              Créez votre compte en quelques secondes et accédez à tous nos
              services en ligne.
            </p>
            <div className="perks">
              {[
                {
                  icon: Package,
                  title: "Suivi de commandes",
                  desc: "En temps réel, à tout moment",
                },
                {
                   icon: ShoppingCart,
                   title: "Livraison rapide",
                   desc: "En 24h dans toute la région",
                 },
                {
                  icon: Bell,
                  title: "Alertes & rappels",
                  desc: "Ne manquez plus vos produits",
                },
                {
                  icon: Tag,
                  title: "Offres exclusives",
                  desc: "Réservées aux membres AfriMarket",
                },
              ].map((p) => (
                <div key={p.title} className="perk">
                  <div className="perk-icon">
                    <p.icon />
                  </div>
                  <div>
                    <strong>{p.title}</strong>
                    <span>{p.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="register-left-footer">
            © 2024 AfriMarket — Qualité vérifiée
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="register-right">
          <div className="register-form-wrap">
            <div className="register-form-header">
              <h1>Créer un compte</h1>
              <p>Remplissez le formulaire ci-dessous pour commencer.</p>
            </div>

            {/* Step indicator */}
            <div className="steps">
              {["Infos", "Sécurité", "Confirmation"].map((label, index) => {
                const stepNumber = index + 1;
                let stepStatus = "";
                if (currentStep === stepNumber) stepStatus = "active";
                if (currentStep > stepNumber) stepStatus = "done";
                const stepClassName = `step ${stepStatus}`;

                return (
                  <div key={label} style={{ display: "contents" }}>
                    <div className={stepClassName}>
                      <div className="step-dot">
                        {currentStep > stepNumber ? <CircleCheck /> : stepNumber}
                      </div>
                      <span className="step-label">{label}</span>
                    </div>
                    {stepNumber < 3 && <div className="step-line" />}
                  </div>
                );
              })}
            </div>

            {error && (
              <div className="register-error">
                <span>
                  <CircleAlert />
                </span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <>
                  <div className="form-group">
                    <label className="form-label">Nom complet</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={`form-input ${formData.name.length > 2 ? "valid" : ""}`}
                      placeholder="Jean Dupont"
                      autoComplete="name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Adresse email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={`form-input ${formData.email.includes("@") && formData.email.includes(".") ? "valid" : ""}`}
                      placeholder="vous@exemple.com"
                      autoComplete="email"
                    />
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <div className="form-group">
                    <label className="form-label">Mot de passe</label>
                    <div className="form-input-wrap">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="form-input has-icon"
                        placeholder="••••••••"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="form-input-icon"
                        onClick={() => setShowPassword(!showPassword)}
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
                    <PasswordStrength password={formData.password} />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Confirmer le mot de passe</label>
                    <div className="form-input-wrap">
                      <input
                        type={showConfirm ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        className={`form-input has-icon ${passwordsMatch ? "valid" : ""} ${passwordsMismatch ? "invalid" : ""}`}
                        placeholder="••••••••"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="form-input-icon"
                        onClick={() => setShowConfirm(!showConfirm)}
                      >
                        {showConfirm ? (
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
                    {passwordsMismatch && (
                      <p
                        style={{
                          fontSize: "0.78rem",
                          color: "#EF5350",
                          marginTop: "5px",
                        }}
                      >
                        Les mots de passe ne correspondent pas
                      </p>
                    )}
                    {passwordsMatch && (
                      <p
                        style={{
                          fontSize: "0.78rem",
                          color: "#0D9E6E",
                          marginTop: "5px",
                        }}
                      >
                        Les mots de passe correspondent
                      </p>
                    )}
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <div className="confirm-box">
                    <p className="confirm-line">
                      <strong>Nom:</strong> {formData.name || "Non renseigné"}
                    </p>
                    <p className="confirm-line">
                      <strong>Email:</strong> {formData.email || "Non renseigné"}
                    </p>
                  </div>

                  <div className="terms-wrap">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={terms}
                      onChange={(e) => setTerms(e.target.checked)}
                      required
                    />
                    <label htmlFor="terms">
                      En créant un compte, j&apos;accepte les{" "}
                      <Link href="/terms">conditions d&apos;utilisation</Link> et la{" "}
                      <Link href="/privacy">politique de confidentialité</Link> de
                      AfriMarket.
                    </label>
                  </div>
                </>
              )}

              <div className="form-actions">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={goToPreviousStep}
                    className="btn-secondary"
                  >
                    Retour
                  </button>
                )}

                {currentStep < 3 ? (
                  <button type="button" onClick={goToNextStep} className="btn-submit">
                    Suivant →
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading || !terms}
                    className="btn-submit"
                  >
                    {loading ? (
                      <>
                        <div className="spinner" /> Création en cours…
                      </>
                    ) : (
                      "Créer mon compte →"
                    )}
                  </button>
                )}
              </div>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span>Déjà un compte ?</span>
              <div className="divider-line" />
            </div>

            <p className="login-link">
              <Link href="/login">Se connecter à mon compte</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
