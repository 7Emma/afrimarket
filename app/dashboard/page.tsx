import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import { getPrismaClient } from "@/app/lib/db";

function formatMoney(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(value);
}

export default async function DashboardPage() {
  const prisma = getPrismaClient();

  let ordersToday = 126;
  let revenueToday = 4980;
  let usersCount = 42;
  let productsCount = 0;
  let recentOrders: Array<{
    id: string;
    customer: string;
    amount: string;
    status: string;
  }> = [
    { id: "AFR-10428", customer: "Aminata C.", amount: "78,90 €", status: "En preparation" },
    { id: "AFR-10427", customer: "Moussa D.", amount: "22,50 €", status: "Expediee" },
    { id: "AFR-10426", customer: "Koffi K.", amount: "133,40 €", status: "Livree" },
  ];

  if (prisma) {
    try {
      const dayStart = new Date();
      dayStart.setHours(0, 0, 0, 0);

      const [orderAgg, orderCountToday, userCountData, productCountData, latestOrders] =
        await Promise.all([
          prisma.order.aggregate({
            _sum: { total: true },
          }),
          prisma.order.count({
            where: { createdAt: { gte: dayStart } },
          }),
          prisma.user.count(),
          prisma.product.count(),
          prisma.order.findMany({
            orderBy: { createdAt: "desc" },
            take: 5,
            select: {
              orderNumber: true,
              total: true,
              status: true,
              user: { select: { name: true } },
            },
          }),
        ]);

      ordersToday = orderCountToday;
      revenueToday = orderAgg._sum.total ?? 0;
      usersCount = userCountData;
      productsCount = productCountData;

      if (latestOrders.length > 0) {
        recentOrders = latestOrders.map((order) => ({
          id: order.orderNumber,
          customer: order.user.name,
          amount: formatMoney(order.total),
          status: order.status,
        }));
      }
    } catch {
      // Fallback on demo values when DB queries fail.
    }
  }

  const kpis = [
    {
      label: "Commandes du jour",
      value: String(ordersToday),
      delta: "Temps reel",
      Icon: Package,
    },
    {
      label: "Chiffre cumule",
      value: formatMoney(revenueToday),
      delta: "Base commandes",
      Icon: CreditCard,
    },
    {
      label: "Clients",
      value: String(usersCount),
      delta: "Comptes inscrits",
      Icon: Users,
    },
    {
      label: "Produits actifs",
      value: String(productsCount),
      delta: "Catalogue",
      Icon: TrendingUp,
    },
  ];

  return (
    <>
      <section className="rounded-2xl bg-[#0B1F3A] px-6 py-7 text-white">
        <p className="text-xs uppercase tracking-[0.12em] text-[#9CB6D9]">
          Panneau d&apos;administration
        </p>
        <h1 className="mt-2 text-2xl font-semibold">Vue d&apos;ensemble</h1>
        <p className="mt-1 text-sm text-[#C6D7EF]">
          Suivi des ventes, commandes et operations en temps reel.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, delta, Icon }) => (
          <article
            key={label}
            className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#5D7090]">{label}</p>
              <div className="rounded-lg bg-[#EEF4FF] p-2 text-[#0B1F3A]">
                <Icon size={16} />
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold text-[#0B1F3A]">{value}</p>
            <p className="mt-1 text-xs font-medium text-[#0D9E6E]">{delta}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">
              Commandes recentes
            </h2>
            <Link
              href="/dashboard/orders"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#1A73E8]"
            >
              Voir tout <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="rounded-xl border border-[#E8EEF9] p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-[#0B1F3A]">{order.id}</p>
                  <span className="rounded-full bg-[#EEF4FF] px-2.5 py-1 text-xs text-[#1D3557]">
                    {order.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#5D7090]">{order.customer}</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                  {order.amount}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-[#0B1F3A]">Actions rapides</h2>
          <div className="mt-4 space-y-3">
            <Link
              href="/dashboard/products"
              className="block rounded-xl border border-[#DCE8FF] bg-[#F7FAFF] px-4 py-3 text-sm text-[#1D3557] hover:bg-[#EEF4FF]"
            >
              Ajouter ou modifier un produit
            </Link>
            <Link
              href="/dashboard/orders"
              className="block rounded-xl border border-[#DCE8FF] bg-[#F7FAFF] px-4 py-3 text-sm text-[#1D3557] hover:bg-[#EEF4FF]"
            >
              Mettre a jour les statuts de livraison
            </Link>
            <Link
              href="/dashboard/customers"
              className="block rounded-xl border border-[#DCE8FF] bg-[#F7FAFF] px-4 py-3 text-sm text-[#1D3557] hover:bg-[#EEF4FF]"
            >
              Consulter les comptes clients
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
