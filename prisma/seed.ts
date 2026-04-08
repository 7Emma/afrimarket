import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({});

async function main() {
  console.log("🌱 Seeding database...");

  // Créer les catégories de supermarché
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "fruits-legumes" },
      update: {},
      create: {
        name: "Fruits & Légumes",
        slug: "fruits-legumes",
        description: "Fruits et légumes frais",
      },
    }),
    prisma.category.upsert({
      where: { slug: "viandes-poissons" },
      update: {},
      create: {
        name: "Viandes & Poissons",
        slug: "viandes-poissons",
        description: "Viandes fraîches et poissons",
      },
    }),
    prisma.category.upsert({
      where: { slug: "epicerie" },
      update: {},
      create: {
        name: "Épicerie",
        slug: "epicerie",
        description: "Produits d'épicerie sèche",
      },
    }),
    prisma.category.upsert({
      where: { slug: "produits-laitiers" },
      update: {},
      create: {
        name: "Produits Laitiers",
        slug: "produits-laitiers",
        description: "Lait, fromage, yaourt, beurre",
      },
    }),
    prisma.category.upsert({
      where: { slug: "pains-cereales" },
      update: {},
      create: {
        name: "Pains & Céréales",
        slug: "pains-cereales",
        description: "Pains frais, céréales, biscuits",
      },
    }),
    prisma.category.upsert({
      where: { slug: "boissons" },
      update: {},
      create: {
        name: "Boissons",
        slug: "boissons",
        description: "Eau, jus, sodas, café, thé",
      },
    }),
    prisma.category.upsert({
      where: { slug: "sauces-condiments" },
      update: {},
      create: {
        name: "Sauces & Condiments",
        slug: "sauces-condiments",
        description: "Sauces, huiles, vinaigres, épices",
      },
    }),
    prisma.category.upsert({
      where: { slug: "surgeles" },
      update: {},
      create: {
        name: "Surgelés",
        slug: "surgeles",
        description: "Produits surgelés",
      },
    }),
    prisma.category.upsert({
      where: { slug: "hygiene-maison" },
      update: {},
      create: {
        name: "Hygiène & Maison",
        slug: "hygiene-maison",
        description: "Produits d'hygiène et d'entretien",
      },
    }),
  ]);

  console.log(`✅ Created ${categories.length} categories`);

  // Créer quelques produits exemple
  const categoryMap = new Map(categories.map((c) => [c.slug, c.id]));

  const products = [
    {
      sku: "BANANE001",
      name: "Bananes",
      description: "Bananes bien mûres",
      price: 2.5,
      categoryId: categoryMap.get("fruits-legumes")!,
      unit: "kg",
      stock: 50,
    },
    {
      sku: "POMME001",
      name: "Pommes",
      description: "Pommes rouges fraiches",
      price: 1.8,
      categoryId: categoryMap.get("fruits-legumes")!,
      unit: "kg",
      stock: 45,
    },
    {
      sku: "TOMATE001",
      name: "Tomates",
      description: "Tomates bien juteuses",
      price: 1.5,
      categoryId: categoryMap.get("fruits-legumes")!,
      unit: "kg",
      stock: 30,
    },
    {
      sku: "LAIT001",
      name: "Lait Entier",
      description: "Lait entier frais 1L",
      price: 1.2,
      categoryId: categoryMap.get("produits-laitiers")!,
      unit: "litre",
      stock: 60,
    },
    {
      sku: "PAIN001",
      name: "Pain Blanc",
      description: "Pain blanc quotidien",
      price: 1.8,
      categoryId: categoryMap.get("pains-cereales")!,
      unit: "pièce",
      stock: 40,
    },
    {
      sku: "EAU001",
      name: "Eau Minérale",
      description: "Eau minérale 1.5L",
      price: 0.8,
      categoryId: categoryMap.get("boissons")!,
      unit: "bouteille",
      stock: 100,
    },
    {
      sku: "HUILE001",
      name: "Huile d'Olive",
      description: "Huile d'olive extra vierge 500ml",
      price: 6.5,
      categoryId: categoryMap.get("sauces-condiments")!,
      unit: "bouteille",
      stock: 25,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: {
        ...product,
        slug: product.name.toLowerCase().replace(/\s+/g, "-"),
      },
    });
  }

  console.log(`✅ Created ${products.length} products`);
  console.log("🎉 Seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
