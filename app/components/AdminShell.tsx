"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Settings,
  ShieldCheck,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Vue d'ensemble", Icon: LayoutDashboard },
  { href: "/dashboard/orders", label: "Commandes", Icon: ShoppingCart },
  { href: "/dashboard/products", label: "Produits", Icon: Package },
  { href: "/dashboard/customers", label: "Clients", Icon: Users },
  { href: "/dashboard/settings", label: "Parametres", Icon: Settings },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F4F8FF]">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-6 px-4 py-6 md:px-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:h-fit">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-[#0B1F3A] p-2 text-white">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#6B7A8D]">Admin</p>
              <p className="font-semibold text-[#0B1F3A]">AfriMarket</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    active
                      ? "bg-[#0B1F3A] text-white"
                      : "text-[#1D3557] hover:bg-[#EEF4FF]"
                  }`}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="space-y-4">{children}</main>
      </div>
    </div>
  );
}
