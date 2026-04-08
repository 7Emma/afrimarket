import LegalShell from "@/app/components/LegalShell";

const sections = [
  {
    title: "Editeur du site",
    bullets: [
      "Raison sociale: AfriMarket",
      "Forme: SARL",
      "Siege social: Paris, France",
      "Email general: contact@afrimarket.fr",
    ],
  },
  {
    title: "Responsabilites",
    body:
      "Les contenus sont fournis a titre informatif. Nous mettons en place des controles qualite mais des erreurs ponctuelles peuvent subsister.",
    bullets: [
      "Disponibilite du service selon maintenance et incidents",
      "Prix et stocks sous reserve de mise a jour",
      "Verification des informations sensibles avant publication",
    ],
  },
  {
    title: "Propriete intellectuelle",
    body:
      "Les contenus, logos, elements graphiques et textes sont proteges. Toute reproduction non autorisee est interdite.",
    highlight:
      "Pour une reutilisation de contenu, une autorisation ecrite prealable est obligatoire.",
  },
  {
    title: "Droit applicable",
    body:
      "Le site est soumis au droit francais. En cas de litige, une resolution amiable est recherchee avant saisine competente.",
  },
];

export default function MentionsLegalesPage() {
  return (
    <LegalShell
      badge="Cadre legal"
      title="Mentions legales"
      subtitle="Les informations legales du service, les responsabilites applicables et le cadre juridique de reference."
      updatedOn="06 mars 2026"
      sections={sections}
      contactLabel="Service legal"
      contactValue="legal@afrimarket.fr"
    />
  );
}
