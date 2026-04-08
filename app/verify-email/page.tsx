"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("Vérification en cours...");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setMessage("Lien de vérification invalide.");
      setSuccess(false);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const verify = async () => {
      try {
        const res = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        const data = await res.json().catch(() => null);
        if (cancelled) return;

        if (res.ok) {
          setSuccess(true);
          setMessage(data?.message || "Votre email a été vérifié.");
        } else {
          setSuccess(false);
          setMessage(data?.error || "Le lien est invalide ou expiré.");
        }
      } catch {
        if (!cancelled) {
          setSuccess(false);
          setMessage("Une erreur est survenue pendant la vérification.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    verify();
    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#F5F8FF",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          background: "white",
          border: "1px solid #E2E9F5",
          borderRadius: "14px",
          padding: "24px",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        <h1 style={{ marginBottom: "10px", color: "#0B1F3A" }}>Vérification email</h1>
        <p style={{ color: success ? "#0D9E6E" : "#6B7A8D", lineHeight: 1.6 }}>
          {loading ? "Validation du lien..." : message}
        </p>
        {!loading && (
          <p style={{ marginTop: "18px" }}>
            <Link href="/login" style={{ color: "#1A73E8", fontWeight: 600 }}>
              Aller à la connexion
            </Link>
          </p>
        )}
      </div>
    </main>
  );
}

