import { Plus, Tag } from "lucide-react";
import { getPrismaClient } from "@/app/lib/db";

function formatMoney(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export default async function DashboardProductsPage() {
  const prisma = getPrismaClient();

  let products: Array<{
    sku: string;
    name: string;
    price: string;
    stock: number;
    category: string;
  }> = [
    {
      sku: "FRU-101",
      name: "Pommes Gala 1kg",
      price: "3,49 €",
      stock: 120,
      category: "Fruits",
    },
  ];

  if (prisma) {
    try {
      const data = await prisma.product.findMany({
        orderBy: { createdAt: "desc" },
        take: 40,
        select: {
          sku: true,
          name: true,
          price: true,
          stock: true,
          category: {
            select: { name: true },
          },
        },
      });

      if (data.length > 0) {
        products = data.map((product) => ({
          sku: product.sku,
          name: product.name,
          price: formatMoney(product.price),
          stock: product.stock,
          category: product.category.name,
        }));
      }
    } catch {
      // Keep fallback rows when DB is unavailable.
    }
  }

  return (
    <section className="rounded-2xl border border-[#DFE8F7] bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[#0B1F3A]">
            Catalogue produits
          </h1>
          <p className="text-sm text-[#5D7090]">
            Gestion des references, prix et stock.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2 text-sm font-medium text-white">
          <Plus size={16} /> Nouveau produit
        </button>
      </div>

      <div className="space-y-3">
        {products.map((product) => (
          <article
            key={product.sku}
            className="rounded-xl border border-[#E6EEF9] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-medium text-[#0B1F3A]">{product.name}</p>
                <p className="text-xs text-[#6B7A8D]">SKU: {product.sku}</p>
              </div>
              <p className="font-semibold text-[#0B1F3A]">{product.price}</p>
            </div>
            <div className="mt-3 flex items-center gap-3 text-xs text-[#5D7090]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2.5 py-1">
                <Tag size={12} /> {product.category}
              </span>
              <span>Stock: {product.stock}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
