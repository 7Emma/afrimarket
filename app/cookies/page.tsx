import LegalShell from "@/app/components/LegalShell";

const sections = [
  {
    title: "Cookies indispensables",
    body:
      "Ces cookies sont obligatoires pour faire fonctionner le site et ne peuvent pas etre desactives via nos interfaces.",
    bullets: [
      "Connexion et securisation de session",
      "Panier et etapes de commande",
      "Preferences techniques de base",
    ],
  },
  {
    title: "Cookies analytiques",
    body:
      "Ils nous aident a mesurer la qualite du service et a corriger les points de friction dans la navigation.",
    bullets: [
      "Mesure des pages consultees",
      "Analyse des parcours et abandons",
      "Detection des erreurs de performance",
    ],
  },
  {
    title: "Cookies marketing",
    body:
      "Ces cookies sont utilises uniquement avec consentement pour personnaliser des offres et campagnes.",
    bullets: [
      "Segmentation des audiences",
      "Affichage de promotions pertinentes",
      "Mesure des campagnes publicitaires",
    ],
    highlight:
      "Tu peux retirer ton consentement a tout moment depuis le bandeau cookies ou les parametres navigateur.",
  },
  {
    title: "Duree de conservation",
    body: "La duree depend du type de cookie et reste strictement encadree.",
    bullets: [
      "Session: suppression a la fermeture du navigateur",
      "Persistants: conservation maximale de 13 mois",
      "Traceurs analytiques: conservation limitee selon reglementation",
    ],
  },
];

export default function CookiesPage() {
  return (
    <LegalShell
      badge="Cookies et consentement"
      title="Politique de cookies"
      subtitle="Cette politique detaille les cookies utilises sur AfriMarket, leur finalite et les moyens de gerer ton consentement."
      updatedOn="06 mars 2026"
      sections={sections}
      contactLabel="Equipe confidentialite"
      contactValue="cookies@afrimarket.fr"
    />
  );
}
