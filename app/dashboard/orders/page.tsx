import { getPrismaClient } from "@/app/lib/db";

function formatDate(input: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(input);
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export default async function DashboardOrdersPage() {
  const prisma = getPrismaClient();

  let orders: Array<{
    id: string;
    customer: string;
    date: string;
    total: string;
    status: string;
  }> = [
    {
      id: "AFR-10428",
      customer: "Aminata C.",
      date: "06/03/2026",
      total: "78,90 €",
      status: "En preparation",
    },
  ];

  if (prisma) {
    try {
      const data = await prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
        select: {
          orderNumber: true,
          createdAt: true,
          total: true,
          status: true,
          user: { select: { name: true } },
        },
      });

      if (data.length > 0) {
        orders = data.map((order) => ({
          id: order.orderNumber,
          customer: order.user.name,
          date: formatDate(order.createdAt),
          total: formatMoney(order.total),
          status: order.status,
        }));
      }
    } catch {
      // Keep fallback rows when DB is unavailable.
    }
  }

  return (
    <>
      <section className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-semibold text-[#0B1F3A]">
          Gestion des commandes
        </h1>
        <p className="mt-1 text-sm text-[#5D7090]">
          Suivez les paiements, la preparation et la livraison.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6EEF9] text-[#5D7090]">
                <th className="px-3 py-2 font-medium">Commande</th>
                <th className="px-3 py-2 font-medium">Client</th>
                <th className="px-3 py-2 font-medium">Date</th>
                <th className="px-3 py-2 font-medium">Total</th>
                <th className="px-3 py-2 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-[#EEF3FB] text-[#1D3557]"
                >
                  <td className="px-3 py-3 font-medium text-[#0B1F3A]">
                    {order.id}
                  </td>
                  <td className="px-3 py-3">{order.customer}</td>
                  <td className="px-3 py-3">{order.date}</td>
                  <td className="px-3 py-3 font-medium">{order.total}</td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-[#EEF4FF] px-2.5 py-1 text-xs">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
