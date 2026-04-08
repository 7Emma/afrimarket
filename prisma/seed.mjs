import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({});

const categories = [
  { name: "Fruits et legumes", slug: "fruits-legumes", description: "Produits frais de saison, fruits et legumes du quotidien", icon: "🥬" },
  { name: "Boucherie et poissonnerie", slug: "boucherie-poissonnerie", description: "Viandes, volailles et poissons frais ou surgeles", icon: "🥩" },
  { name: "Produits laitiers", slug: "produits-laitiers", description: "Laits, yaourts, fromages et desserts lactes", icon: "🧀" },
  { name: "Epicerie salee", slug: "epicerie-salee", description: "Pates, riz, conserves, sauces et ingredients cuisine", icon: "🍝" },
  { name: "Epicerie sucree", slug: "epicerie-sucree", description: "Petit dejeuner, biscuits, confiseries et desserts", icon: "🍫" },
  { name: "Boissons", slug: "boissons", description: "Eaux, jus, sodas, cafes, thes et boissons vegetales", icon: "🥤" },
  { name: "Surgeles", slug: "surgeles", description: "Repas, legumes, viandes et desserts surgeles", icon: "🧊" },
  { name: "Hygiene et beaute", slug: "hygiene-beaute", description: "Soins du corps, hygiene intime et beaute", icon: "🧴" },
  { name: "Maison et entretien", slug: "maison-entretien", description: "Menage, lessive, entretien maison et vaisselle", icon: "🧽" },
  { name: "Bebe", slug: "bebe", description: "Couches, alimentation bebe et hygiene enfant", icon: "🍼" },
];

const products = [
  { sku: "FRU-0001", slug: "pommes-gala-1kg", name: "Pommes Gala 1kg", description: "Pommes croquantes et sucrees origine locale", price: 3.49, stock: 120, categorySlug: "fruits-legumes", image: "", images: [] },
  { sku: "FRU-0002", slug: "bananes-cavendish-1kg", name: "Bananes Cavendish 1kg", description: "Bananes douces riches en potassium", price: 2.79, stock: 140, categorySlug: "fruits-legumes", image: "", images: [] },
  { sku: "FRU-0003", slug: "tomates-rondes-1kg", name: "Tomates rondes 1kg", description: "Tomates fraiches pour salades et cuisson", price: 2.99, stock: 85, categorySlug: "fruits-legumes", image: "", images: [] },
  { sku: "BOU-0001", slug: "poulet-fermier-1kg", name: "Poulet fermier 1kg", description: "Poulet entier pret a cuire", price: 8.9, stock: 40, categorySlug: "boucherie-poissonnerie", image: "", images: [] },
  { sku: "BOU-0002", slug: "filet-saumon-400g", name: "Filet de saumon 400g", description: "Saumon frais riche en omega 3", price: 12.5, stock: 26, categorySlug: "boucherie-poissonnerie", image: "", images: [] },
  { sku: "LAI-0001", slug: "lait-demi-ecreme-1l", name: "Lait demi-ecreme 1L", description: "Lait UHT demi-ecreme riche en calcium", price: 1.19, stock: 210, categorySlug: "produits-laitiers", image: "", images: [] },
  { sku: "LAI-0002", slug: "yaourt-nature-x8", name: "Yaourt nature x8", description: "Yaourt nature onctueux sans sucre ajoute", price: 2.49, stock: 90, categorySlug: "produits-laitiers", image: "", images: [] },
  { sku: "LAI-0003", slug: "emmental-rape-200g", name: "Emmental rape 200g", description: "Fromage rape pour gratins et pates", price: 2.75, stock: 78, categorySlug: "produits-laitiers", image: "", images: [] },
  { sku: "EPI-0001", slug: "pates-spaghetti-500g", name: "Pates spaghetti 500g", description: "Spaghetti de ble dur cuisson 9 minutes", price: 1.39, stock: 160, categorySlug: "epicerie-salee", image: "", images: [] },
  { sku: "EPI-0002", slug: "riz-basmati-1kg", name: "Riz basmati 1kg", description: "Riz long parfum delicat", price: 3.29, stock: 95, categorySlug: "epicerie-salee", image: "", images: [] },
  { sku: "EPI-0003", slug: "sauce-tomate-basilic", name: "Sauce tomate basilic", description: "Sauce cuisine prete a l'emploi au basilic", price: 2.15, stock: 70, categorySlug: "epicerie-salee", image: "", images: [] },
  { sku: "EPS-0001", slug: "cereales-muesli-500g", name: "Cereales muesli 500g", description: "Melange croustillant de cereales et fruits secs", price: 3.99, stock: 64, categorySlug: "epicerie-sucree", image: "", images: [] },
  { sku: "EPS-0002", slug: "chocolat-noir-70-100g", name: "Chocolat noir 70% 100g", description: "Tablette chocolat noir intense", price: 1.89, stock: 118, categorySlug: "epicerie-sucree", image: "", images: [] },
  { sku: "BOI-0001", slug: "eau-minerale-6x1-5l", name: "Eau minerale 6x1.5L", description: "Pack familial eau minerale naturelle", price: 3.99, stock: 130, categorySlug: "boissons", image: "", images: [] },
  { sku: "BOI-0002", slug: "jus-orange-1l", name: "Jus d'orange 1L", description: "Jus 100% pur jus sans sucres ajoutes", price: 2.29, stock: 75, categorySlug: "boissons", image: "", images: [] },
  { sku: "BOI-0003", slug: "cafe-moulu-250g", name: "Cafe moulu 250g", description: "Cafe arabica intensite moyenne", price: 4.49, stock: 52, categorySlug: "boissons", image: "", images: [] },
  { sku: "SUR-0001", slug: "pizza-margherita-surgelee", name: "Pizza margherita surgelee", description: "Pizza classique mozzarella et tomate", price: 4.29, stock: 48, categorySlug: "surgeles", image: "", images: [] },
  { sku: "SUR-0002", slug: "haricots-verts-surgeles-1kg", name: "Haricots verts surgeles 1kg", description: "Legumes surgeles prets a cuire", price: 3.69, stock: 60, categorySlug: "surgeles", image: "", images: [] },
  { sku: "HYG-0001", slug: "gel-douche-aloe-vera", name: "Gel douche aloe vera", description: "Gel douche hydratant pour toute la famille", price: 2.95, stock: 110, categorySlug: "hygiene-beaute", image: "", images: [] },
  { sku: "HYG-0002", slug: "shampooing-doux-400ml", name: "Shampooing doux 400ml", description: "Shampooing usage frequent", price: 3.75, stock: 74, categorySlug: "hygiene-beaute", image: "", images: [] },
  { sku: "MAI-0001", slug: "lessive-liquide-2l", name: "Lessive liquide 2L", description: "Lessive concentree 40 lavages", price: 8.99, stock: 56, categorySlug: "maison-entretien", image: "", images: [] },
  { sku: "MAI-0002", slug: "liquide-vaisselle-citron-750ml", name: "Liquide vaisselle citron 750ml", description: "Degraisse et fait briller", price: 2.19, stock: 88, categorySlug: "maison-entretien", image: "", images: [] },
  { sku: "BEB-0001", slug: "couches-bebe-taille-4-x52", name: "Couches bebe taille 4 x52", description: "Couches confort pour bebe 7-14kg", price: 16.9, stock: 34, categorySlug: "bebe", image: "", images: [] },
  { sku: "BEB-0002", slug: "petits-pots-legumes-x12", name: "Petits pots legumes x12", description: "Purees legumes des 6 mois", price: 11.5, stock: 29, categorySlug: "bebe", image: "", images: [] },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        icon: category.icon,
      },
      create: category,
    });
  }

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        image: product.image,
        images: product.images,
        category: { connect: { slug: product.categorySlug } },
      },
      create: {
        sku: product.sku,
        slug: product.slug,
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        image: product.image,
        images: product.images,
        category: { connect: { slug: product.categorySlug } },
      },
    });
  }

  console.log(
    `Seed termine: ${categories.length} categories et ${products.length} produits.`
  );
}

main()
  .catch((error) => {
    console.error("Erreur seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
