import LegalShell from "@/app/components/LegalShell";

const sections = [
  {
    title: "Donnees collectees",
    body:
      "Nous collectons les informations necessaires au fonctionnement du service: identite, adresses, historique de commandes et donnees techniques de navigation.",
    bullets: [
      "Identite: nom, prenom, email, telephone",
      "Adresses de livraison et de facturation",
      "Historique de commandes et statut des paiements",
      "Donnees de session et securite du compte",
    ],
  },
  {
    title: "Finalites du traitement",
    body: "Les donnees sont utilisees uniquement pour executer le service et respecter nos obligations legales.",
    bullets: [
      "Preparation et suivi des commandes",
      "Gestion des remboursements et retours",
      "Support client et prevention de fraude",
      "Communication commerciale uniquement avec consentement",
    ],
  },
  {
    title: "Conservation et suppression",
    body:
      "Nous appliquons une conservation limitee dans le temps avec purge automatique des donnees non necessaires.",
    bullets: [
      "Compte actif: conservation pendant la duree de vie du compte",
      "Compte supprime: suppression des donnees operationnelles sous 30 jours",
      "Pieces comptables: conservation selon les obligations fiscales",
    ],
    highlight:
      "Tu peux demander acces, rectification, portabilite ou suppression de tes donnees a tout moment.",
  },
  {
    title: "Partage des donnees",
    body:
      "Nous ne revendons pas tes donnees. Le partage est limite aux sous-traitants strictement necessaires.",
    bullets: [
      "Prestataire de paiement securise",
      "Transporteurs pour la livraison",
      "Hebergeur et services techniques",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalShell
      badge="Protection des donnees"
      title="Politique de confidentialite"
      subtitle="Cette page explique clairement quelles donnees sont traitees, pourquoi elles sont traitees et comment tu peux exercer tes droits RGPD."
      updatedOn="06 mars 2026"
      sections={sections}
      contactLabel="DPO"
      contactValue="privacy@afrimarket.fr"
    />
  );
}
