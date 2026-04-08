"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";

type AccountTab = "overview" | "orders" | "addresses" | "security";

type Profile = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
};

type Address = {
    id: string;
    label: string;
    street: string;
    city: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
};

type Order = {
    id: string;
    date: string;
    status: "Livree" | "En preparation" | "En livraison";
    amount: number;
    itemCount: number;
};

const tabs: Array<{ id: AccountTab; label: string; icon: string }> = [
    { id: "overview", label: "Apercu", icon: "◉" },
    { id: "orders", label: "Commandes", icon: "◈" },
    { id: "addresses", label: "Adresses", icon: "◎" },
    { id: "security", label: "Securite", icon: "◇" },
];

const sampleOrders: Order[] = [
    {
        id: "CMD-93214",
        date: "06 mars 2026",
        status: "En livraison",
        amount: 74.2,
        itemCount: 8,
    },
    {
        id: "CMD-91033",
        date: "02 mars 2026",
        status: "Livree",
        amount: 31.5,
        itemCount: 4,
    },
    {
        id: "CMD-88451",
        date: "24 fevrier 2026",
        status: "Livree",
        amount: 118.9,
        itemCount: 13,
    },
    {
        id: "CMD-87029",
        date: "19 fevrier 2026",
        status: "En preparation",
        amount: 46.3,
        itemCount: 6,
    },
];

export default function AccountPage() {
    const { data: session, status } = useSession();
    const [activeTab, setActiveTab] = useState<AccountTab>("overview");
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [profile, setProfile] = useState<Profile>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });

    const [addresses, setAddresses] = useState<Address[]>([]);

    // Charger les données au montage
    useEffect(() => {
        if (status === "unauthenticated") {
            window.location.href = "/login";
            return;
        }

        if (status === "authenticated") {
            fetchProfileData();
        }
    }, [status]);

    const fetchProfileData = async () => {
        try {
            setLoading(true);
            setError("");

            const [profileRes, addressesRes, ordersRes] = await Promise.all([
                fetch("/api/users/profile"),
                fetch("/api/users/addresses"),
                fetch("/api/orders"),
            ]);

            if (!profileRes.ok || !addressesRes.ok || !ordersRes.ok) {
                throw new Error("Erreur lors du chargement des données");
            }

            const profileData = await profileRes.json();
            const addressesData = await addressesRes.json();
            const ordersData = await ordersRes.json();

            if (profileData.success && profileData.data) {
              const { name = "", email = "", phone = "" } = profileData.data;
              let firstName = "";
              let lastName = "";

              if (name) {
                const parts = name.trim().split(/\s+/);
                firstName = parts[0] || "";
                lastName = parts.slice(1).join(" ") || "";
              }

              setProfile({
                firstName,
                lastName,
                email,
                phone: phone || "",
              });
            }

            if (addressesData.success && addressesData.data && Array.isArray(addressesData.data)) {
              setAddresses(addressesData.data);
            } else if (Array.isArray(addressesData.data)) {
              setAddresses(addressesData.data);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erreur inconnue");
            console.error("Erreur chargement profil:", err);
        } finally {
            setLoading(false);
        }
    };

    const fullName = `${profile.firstName} ${profile.lastName}`;
    const initials = `${profile.firstName[0] ?? ""}${profile.lastName[0] ?? ""}`;

    const totals = useMemo(() => {
        const spent = sampleOrders.reduce((sum, order) => sum + order.amount, 0);
        const items = sampleOrders.reduce((sum, order) => sum + order.itemCount, 0);
        return {
            spent,
            items,
            orders: sampleOrders.length,
        };
    }, []);

    const updateProfile = (field: keyof Profile, value: string) => {
        setProfile((prev) => ({ ...prev, [field]: value }));
    };

    const saveProfile = async () => {
        try {
            const res = await fetch("/api/users/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: `${profile.firstName} ${profile.lastName}`,
                    phone: profile.phone,
                }),
            });

            if (!res.ok) throw new Error("Erreur lors de la sauvegarde");
            setIsEditingProfile(false);
            alert("Profil mis à jour avec succès!");
        } catch (err) {
            alert(err instanceof Error ? err.message : "Erreur inconnue");
        }
    };

    const setDefaultAddress = async (id: string) => {
        try {
            const res = await fetch(`/api/users/addresses/${id}`, { method: "POST" });
            if (!res.ok) throw new Error("Erreur lors de la mise à jour");
            setAddresses((prev) =>
                prev.map((a) => ({ ...a, isDefault: a.id === id })),
            );
        } catch (err) {
            alert(err instanceof Error ? err.message : "Erreur inconnue");
        }
    };

    const deleteAddress = async (id: string) => {
        try {
            const res = await fetch(`/api/users/addresses/${id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Erreur lors de la suppression");
            setAddresses((prev) => prev.filter((a) => a.id !== id));
        } catch (err) {
            alert(err instanceof Error ? err.message : "Erreur inconnue");
        }
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .acc-page {
          font-family: 'DM Sans', sans-serif;
          background: #F5F8FF;
          color: #0B1F3A;
          min-height: 100vh;
        }

        .acc-hero {
          position: relative;
          background: #080F1E;
          overflow: hidden;
          padding: 70px 24px 84px;
        }

        .acc-hero-bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 58% 82% at 84% 15%, rgba(26,115,232,0.3) 0%, transparent 60%),
            radial-gradient(ellipse 46% 62% at 12% 82%, rgba(10,175,184,0.22) 0%, transparent 55%);
          pointer-events: none;
        }

        .acc-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }

        .acc-hero-inner {
          position: relative; z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .acc-badge {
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

        .acc-hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.1rem, 4.3vw, 3rem);
          color: white;
          line-height: 1.08;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }

        .acc-hero p {
          color: rgba(255,255,255,0.48);
          font-size: 0.95rem;
          line-height: 1.7;
          max-width: 620px;
          font-weight: 300;
        }

        .acc-kpis {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }

        .acc-kpi {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 11px;
          padding: 10px 12px;
          min-width: 120px;
          text-align: right;
        }

        .acc-kpi strong {
          display: block;
          color: white;
          font-size: 1.1rem;
          font-weight: 700;
        }

        .acc-kpi span {
          color: rgba(255,255,255,0.35);
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .acc-layout {
          max-width: 1100px;
          margin: -30px auto 0;
          padding: 0 24px 70px;
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 18px;
          align-items: start;
        }

        @media (max-width: 940px) {
          .acc-layout {
            grid-template-columns: 1fr;
          }
        }

        .acc-side {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          overflow: hidden;
          position: sticky;
          top: 84px;
        }

        .acc-side-head {
          padding: 18px;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .acc-avatar {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .acc-side-head small {
          color: rgba(255,255,255,0.78);
          font-size: 0.74rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .acc-nav {
          padding: 12px;
          display: grid;
          gap: 6px;
        }

        .acc-nav-btn {
          border: none;
          background: transparent;
          text-align: left;
          width: 100%;
          padding: 10px 12px;
          border-radius: 10px;
          color: #61758D;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          font-weight: 500;
        }

        .acc-nav-btn.active {
          background: #EEF5FF;
          color: #1A73E8;
          border: 1px solid #D8E8FF;
        }

        .acc-nav-btn:hover {
          background: #F7FAFF;
        }

        .acc-main {
          display: grid;
          gap: 16px;
        }

        .acc-card {
          background: white;
          border: 1.5px solid #E2E9F5;
          border-radius: 14px;
          padding: 22px;
        }

        .acc-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
        }

        .acc-card h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.4rem;
          letter-spacing: -0.01em;
          color: #0B1F3A;
        }

        .acc-muted {
          color: #6A7E95;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        .acc-btn {
          border: 1px solid #CFE0F4;
          background: #F8FBFF;
          color: #254562;
          padding: 9px 12px;
          border-radius: 9px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
        }

        .acc-btn.primary {
          border-color: #1A73E8;
          background: linear-gradient(135deg, #1A73E8, #0AAFB8);
          color: white;
        }

        .acc-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        @media (max-width: 720px) {
          .acc-grid {
            grid-template-columns: 1fr;
          }
        }

        .acc-field {
          display: grid;
          gap: 6px;
        }

        .acc-field label {
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #8CA0B6;
          font-weight: 600;
        }

        .acc-field input {
          width: 100%;
          border: 1.5px solid #DFE9F6;
          border-radius: 9px;
          padding: 10px 12px;
          font-size: 0.9rem;
          color: #21435E;
          background: #FAFCFF;
        }

        .acc-field input:disabled {
          opacity: 0.82;
        }

        .acc-order {
          border: 1px solid #E6EEF8;
          border-radius: 11px;
          padding: 12px;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 10px;
          margin-bottom: 10px;
        }

        .acc-order strong {
          color: #0B1F3A;
          font-size: 0.92rem;
        }

        .acc-order p {
          color: #657A91;
          font-size: 0.83rem;
          margin-top: 4px;
        }

        .acc-status {
          border-radius: 99px;
          padding: 5px 9px;
          font-size: 0.72rem;
          font-weight: 600;
          border: 1px solid transparent;
          height: fit-content;
        }

        .acc-status.livree {
          background: #EAF9F1;
          border-color: #C4EFD7;
          color: #11794A;
        }

        .acc-status.prep {
          background: #FFF8E8;
          border-color: #F3DEAF;
          color: #8B6400;
        }

        .acc-status.livraison {
          background: #EDF4FF;
          border-color: #D1E3FF;
          color: #1A5BC4;
        }

        .acc-address {
          border: 1px solid #E6EEF8;
          border-radius: 11px;
          padding: 12px;
          margin-bottom: 10px;
        }

        .acc-address-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 8px;
        }

        .acc-tag {
          font-size: 0.7rem;
          border-radius: 99px;
          padding: 4px 8px;
          border: 1px solid #D0E2FC;
          color: #1A73E8;
          background: #EEF5FF;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 600;
        }

        .acc-inline {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .acc-alert {
          border-left: 3px solid #0AAFB8;
          background: #EEF9FB;
          border-radius: 8px;
          padding: 12px;
          color: #22555A;
          font-size: 0.88rem;
          line-height: 1.55;
          margin-top: 12px;
        }
      `}</style>

            <div className="acc-page">
                <section className="acc-hero">
                    <div className="acc-hero-bg" />
                    <div className="acc-hero-grid" />
                    <div className="acc-hero-inner">
                        <div>
                            <span className="acc-badge">Espace client</span>
                            <h1>Mon compte</h1>
                            <p>
                                Gere ton profil, suis tes commandes et mets a jour tes adresses
                                de livraison depuis un espace unique.
                            </p>
                        </div>

                        <div className="acc-kpis">
                            <div className="acc-kpi">
                                <strong>{totals.orders}</strong>
                                <span>Commandes</span>
                            </div>
                            <div className="acc-kpi">
                                <strong>{totals.items}</strong>
                                <span>Articles</span>
                            </div>
                            <div className="acc-kpi">
                                <strong>{totals.spent.toFixed(2)} EUR</strong>
                                <span>Total achats</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="acc-layout">
                    <aside className="acc-side">
                        <div className="acc-side-head">
                            <div className="acc-avatar">{initials}</div>
                            <div>
                                <strong>{fullName}</strong>
                                <br />
                                <small>Client actif</small>
                            </div>
                        </div>

                        <button
                            onClick={() => signOut({ redirect: true, callbackUrl: "/" })}
                            style={{
                                width: "100%",
                                padding: "10px 16px",
                                background: "rgba(220,38,38,0.1)",
                                border: "1px solid rgba(220,38,38,0.3)",
                                color: "#dc2626",
                                borderRadius: "8px",
                                fontSize: "0.85rem",
                                fontWeight: 500,
                                cursor: "pointer",
                                transition: "all 0.2s",
                                marginBottom: "16px",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "rgba(220,38,38,0.2)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "rgba(220,38,38,0.1)";
                            }}
                        >
                            Se déconnecter
                        </button>

                        <nav className="acc-nav">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    className={`acc-nav-btn ${activeTab === tab.id ? "active" : ""}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <span>{tab.icon}</span>
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </nav>
                    </aside>

                    <main className="acc-main">
                        {activeTab === "overview" && (
                            <article className="acc-card">
                                <div className="acc-card-head">
                                    <h2>Informations personnelles</h2>
                                    <div style={{ display: "flex", gap: "8px" }}>
                                        {isEditingProfile && (
                                            <button className="acc-btn primary" onClick={saveProfile}>
                                                Sauvegarder
                                            </button>
                                        )}
                                        <button
                                            className={`acc-btn ${isEditingProfile ? "" : "primary"}`}
                                            onClick={() => setIsEditingProfile((prev) => !prev)}
                                        >
                                            {isEditingProfile ? "Annuler" : "Modifier"}
                                        </button>
                                    </div>
                                </div>

                                <div className="acc-grid">
                                    <div className="acc-field">
                                        <label>Prenom</label>
                                        <input
                                            value={profile.firstName}
                                            onChange={(e) =>
                                                updateProfile("firstName", e.target.value)
                                            }
                                            disabled={!isEditingProfile}
                                        />
                                    </div>
                                    <div className="acc-field">
                                        <label>Nom</label>
                                        <input
                                            value={profile.lastName}
                                            onChange={(e) =>
                                                updateProfile("lastName", e.target.value)
                                            }
                                            disabled={!isEditingProfile}
                                        />
                                    </div>
                                    <div className="acc-field">
                                        <label>Email</label>
                                        <input
                                            value={profile.email}
                                            onChange={(e) => updateProfile("email", e.target.value)}
                                            disabled={!isEditingProfile}
                                        />
                                    </div>
                                    <div className="acc-field">
                                        <label>Telephone</label>
                                        <input
                                            value={profile.phone}
                                            onChange={(e) => updateProfile("phone", e.target.value)}
                                            disabled={!isEditingProfile}
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="acc-alert" style={{ color: "#c00" }}>
                                        {error}
                                    </div>
                                )}
                                {!error && loading && (
                                    <div className="acc-alert">Chargement de vos données...</div>
                                )}
                                {!error && !loading && (
                                    <div className="acc-alert">
                                        Vos données personnelles sont chargées depuis votre compte.
                                    </div>
                                )}
                            </article>
                        )}

                        {activeTab === "orders" && (
                            <article className="acc-card">
                                <div className="acc-card-head">
                                    <h2>Historique des commandes</h2>
                                    <Link href="/products" className="acc-btn primary">
                                        Continuer mes achats
                                    </Link>
                                </div>

                                {sampleOrders.map((order) => {
                                    const statusClass =
                                        order.status === "Livree"
                                            ? "livree"
                                            : order.status === "En preparation"
                                                ? "prep"
                                                : "livraison";

                                    return (
                                        <div key={order.id} className="acc-order">
                                            <div>
                                                <strong>{order.id}</strong>
                                                <p>
                                                    {order.date} · {order.itemCount} articles ·{" "}
                                                    {order.amount.toFixed(2)} EUR
                                                </p>
                                            </div>
                                            <span className={`acc-status ${statusClass}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                    );
                                })}
                            </article>
                        )}

                        {activeTab === "addresses" && (
                            <article className="acc-card">
                                <div className="acc-card-head">
                                    <h2>Adresses de livraison</h2>
                                    <button className="acc-btn">Ajouter une adresse</button>
                                </div>

                                {addresses.map((address) => (
                                    <div key={address.id} className="acc-address">
                                        <div className="acc-address-top">
                                            <strong>{address.label}</strong>
                                            {address.isDefault && (
                                                <span className="acc-tag">Par defaut</span>
                                            )}
                                        </div>
                                        <p className="acc-muted">
                                            {address.street}, {address.zipCode} {address.city},{" "}
                                            {address.country}
                                        </p>
                                        <div className="acc-inline" style={{ marginTop: 10 }}>
                                            {!address.isDefault && (
                                                <button
                                                    className="acc-btn"
                                                    onClick={() => setDefaultAddress(address.id)}
                                                >
                                                    Definir par defaut
                                                </button>
                                            )}
                                            <button
                                                className="acc-btn"
                                                onClick={() => deleteAddress(address.id)}
                                            >
                                                Supprimer
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </article>
                        )}

                        {activeTab === "security" && (
                            <article className="acc-card">
                                <div className="acc-card-head">
                                    <h2>Securite du compte</h2>
                                </div>

                                <div className="acc-grid">
                                    <div className="acc-address" style={{ marginBottom: 0 }}>
                                        <strong>Mot de passe</strong>
                                        <p className="acc-muted">
                                            Derniere mise a jour il y a 32 jours.
                                        </p>
                                        <div className="acc-inline" style={{ marginTop: 10 }}>
                                            <button className="acc-btn">
                                                Changer le mot de passe
                                            </button>
                                        </div>
                                    </div>

                                    <div className="acc-address" style={{ marginBottom: 0 }}>
                                        <strong>Authentification a deux facteurs</strong>
                                        <p className="acc-muted">
                                            Ajoute une verification supplementaire a la connexion.
                                        </p>
                                        <div className="acc-inline" style={{ marginTop: 10 }}>
                                            <button className="acc-btn primary">Activer 2FA</button>
                                        </div>
                                    </div>
                                </div>

                                <div className="acc-alert">
                                    Conseil: active la double authentification et evite de
                                    reutiliser le meme mot de passe sur plusieurs services.
                                </div>
                            </article>
                        )}
                    </main>
                </section>
            </div>
        </>
    );
}
