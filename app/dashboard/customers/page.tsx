import { Mail, Phone } from "lucide-react";
import { getPrismaClient } from "@/app/lib/db";

export default async function DashboardCustomersPage() {
  const prisma = getPrismaClient();

  let customers: Array<{
    name: string;
    email: string;
    phone: string;
    orders: number;
  }> = [
    {
      name: "Aminata Cisse",
      email: "aminata@example.com",
      phone: "+33 6 00 00 00 01",
      orders: 14,
    },
  ];

  if (prisma) {
    try {
      const data = await prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        take: 40,
        select: {
          name: true,
          email: true,
          phone: true,
          _count: {
            select: { orders: true },
          },
        },
      });

      if (data.length > 0) {
        customers = data.map((user) => ({
          name: user.name,
          email: user.email,
          phone: user.phone ?? "Non renseigne",
          orders: user._count.orders,
        }));
      }
    } catch {
      // Keep fallback rows when DB is unavailable.
    }
  }

  return (
    <section className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm">
      <h1 className="text-2xl font-semibold text-[#0B1F3A]">Clients</h1>
      <p className="mt-1 text-sm text-[#5D7090]">
        Fiches clients et historique de commandes.
      </p>

      <div className="mt-4 space-y-3">
        {customers.map((customer) => (
          <article
            key={customer.email}
            className="rounded-xl border border-[#E6EEF9] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-medium text-[#0B1F3A]">{customer.name}</p>
              <span className="rounded-full bg-[#EEF4FF] px-2.5 py-1 text-xs text-[#1D3557]">
                {customer.orders} commandes
              </span>
            </div>
            <div className="mt-2 space-y-1 text-sm text-[#5D7090]">
              <p className="inline-flex items-center gap-2">
                <Mail size={14} />
                {customer.email}
              </p>
              <p className="inline-flex items-center gap-2">
                <Phone size={14} />
                {customer.phone}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
