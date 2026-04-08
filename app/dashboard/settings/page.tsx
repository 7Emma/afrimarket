import { Bell, Globe, Shield } from "lucide-react";

const options = [
  { title: "Notifications", desc: "Alertes commandes, stock et incidents", Icon: Bell },
  { title: "Parametres boutique", desc: "Nom, devise, zones de livraison", Icon: Globe },
  { title: "Securite", desc: "Acces admin, roles et permissions", Icon: Shield },
];

export default function DashboardSettingsPage() {
  return (
    <section className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm">
      <h1 className="text-2xl font-semibold text-[#0B1F3A]">Parametres admin</h1>
      <p className="mt-1 text-sm text-[#5D7090]">Configuration globale du panneau d&apos;administration.</p>

      <div className="mt-5 space-y-3">
        {options.map((option) => (
          <article key={option.title} className="flex items-start gap-3 rounded-xl border border-[#E6EEF9] p-4">
            <div className="rounded-lg bg-[#EEF4FF] p-2 text-[#0B1F3A]">
              <option.Icon size={16} />
            </div>
            <div>
              <h2 className="font-medium text-[#0B1F3A]">{option.title}</h2>
              <p className="text-sm text-[#5D7090]">{option.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
