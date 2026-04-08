export type SupermarketCategory = {
  id: number;
  name: string;
  slug: string;
  icon: string;
  description: string;
  productCount: number;
  palette: { bg: string; accent: string; text: string };
};

export type SupermarketProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  categorySlug: string;
  stock: number;
  image?: string;
  badge?: string;
  rating?: number;
};

export const SUPERMARKET_CATEGORIES: SupermarketCategory[] = [
  {
    id: 1,
    name: "Fruits et legumes",
    slug: "fruits-legumes",
    icon: "🥬",
    description: "Produits frais de saison, fruits et legumes du quotidien",
    productCount: 42,
    palette: { bg: "#EAF8EE", accent: "#2E7D32", text: "#1B5E20" },
  },
  {
    id: 2,
    name: "Boucherie et poissonnerie",
    slug: "boucherie-poissonnerie",
    icon: "🥩",
    description: "Viandes, volailles et poissons frais ou surgeles",
    productCount: 28,
    palette: { bg: "#FFF1F0", accent: "#D84315", text: "#8A2D12" },
  },
  {
    id: 3,
    name: "Produits laitiers",
    slug: "produits-laitiers",
    icon: "🧀",
    description: "Laits, yaourts, fromages et desserts lactes",
    productCount: 36,
    palette: { bg: "#F1F5FF", accent: "#1A73E8", text: "#0D47A1" },
  },
  {
    id: 4,
    name: "Epicerie salee",
    slug: "epicerie-salee",
    icon: "🍝",
    description: "Pates, riz, conserves, sauces et ingredients cuisine",
    productCount: 63,
    palette: { bg: "#FFF8E8", accent: "#F59E0B", text: "#8A5A00" },
  },
  {
    id: 5,
    name: "Epicerie sucree",
    slug: "epicerie-sucree",
    icon: "🍫",
    description: "Petit dejeuner, biscuits, confiseries et desserts",
    productCount: 47,
    palette: { bg: "#FFF0F7", accent: "#D81B60", text: "#880E4F" },
  },
  {
    id: 6,
    name: "Boissons",
    slug: "boissons",
    icon: "🥤",
    description: "Eaux, jus, sodas, cafes, thés et boissons vegetales",
    productCount: 39,
    palette: { bg: "#EAFBFF", accent: "#0288D1", text: "#01579B" },
  },
  {
    id: 7,
    name: "Surgeles",
    slug: "surgeles",
    icon: "🧊",
    description: "Repas, legumes, viandes et desserts surgeles",
    productCount: 31,
    palette: { bg: "#EEF4FF", accent: "#5C6BC0", text: "#303F9F" },
  },
  {
    id: 8,
    name: "Hygiene et beaute",
    slug: "hygiene-beaute",
    icon: "🧴",
    description: "Soins du corps, hygiene intime et produits beaute",
    productCount: 54,
    palette: { bg: "#F8EEFF", accent: "#8E24AA", text: "#4A148C" },
  },
  {
    id: 9,
    name: "Maison et entretien",
    slug: "maison-entretien",
    icon: "🧽",
    description: "Menage, lessive, entretien maison et vaisselle",
    productCount: 33,
    palette: { bg: "#ECFAFF", accent: "#0097A7", text: "#006064" },
  },
  {
    id: 10,
    name: "Bebe",
    slug: "bebe",
    icon: "🍼",
    description: "Couches, alimentation bebe et hygiene enfant",
    productCount: 24,
    palette: { bg: "#FFF3F8", accent: "#EC407A", text: "#AD1457" },
  },
];

export const SUPERMARKET_DEMO_PRODUCTS: SupermarketProduct[] = [
  {
    id: "demo-1",
    name: "Pommes Gala 1kg",
    description: "Pommes croquantes et sucrees origine locale",
    price: 3.49,
    category: "Fruits et legumes",
    categorySlug: "fruits-legumes",
    stock: 120,
    badge: "Top ventes",
    rating: 4.7,
  },
  {
    id: "demo-2",
    name: "Tomates rondes 1kg",
    description: "Tomates fraiches pour salades et cuisson",
    price: 2.99,
    category: "Fruits et legumes",
    categorySlug: "fruits-legumes",
    stock: 85,
    rating: 4.5,
  },
  {
    id: "demo-3",
    name: "Lait demi-ecreme 1L",
    description: "Lait UHT demi-ecreme riche en calcium",
    price: 1.19,
    category: "Produits laitiers",
    categorySlug: "produits-laitiers",
    stock: 210,
    rating: 4.6,
  },
  {
    id: "demo-4",
    name: "Yaourt nature x8",
    description: "Yaourt nature onctueux sans sucre ajoute",
    price: 2.49,
    category: "Produits laitiers",
    categorySlug: "produits-laitiers",
    stock: 90,
    rating: 4.4,
  },
  {
    id: "demo-5",
    name: "Pates spaghetti 500g",
    description: "Spaghetti de ble dur cuisson 9 minutes",
    price: 1.39,
    category: "Epicerie salee",
    categorySlug: "epicerie-salee",
    stock: 160,
    rating: 4.8,
  },
  {
    id: "demo-6",
    name: "Sauce tomate basilic",
    description: "Sauce cuisine prete a l'emploi au basilic",
    price: 2.15,
    category: "Epicerie salee",
    categorySlug: "epicerie-salee",
    stock: 70,
    rating: 4.3,
  },
  {
    id: "demo-7",
    name: "Eau minerale 6x1.5L",
    description: "Pack familial eau minerale naturelle",
    price: 3.99,
    category: "Boissons",
    categorySlug: "boissons",
    stock: 130,
    badge: "Prix mini",
    rating: 4.7,
  },
  {
    id: "demo-8",
    name: "Jus d'orange 1L",
    description: "Jus 100% pur jus sans sucres ajoutes",
    price: 2.29,
    category: "Boissons",
    categorySlug: "boissons",
    stock: 75,
    rating: 4.4,
  },
  {
    id: "demo-9",
    name: "Pizza margherita surgelee",
    description: "Pizza classique mozzarella et tomate",
    price: 4.29,
    category: "Surgeles",
    categorySlug: "surgeles",
    stock: 48,
    rating: 4.2,
  },
  {
    id: "demo-10",
    name: "Lessive liquide 2L",
    description: "Lessive concentree 40 lavages",
    price: 8.99,
    category: "Maison et entretien",
    categorySlug: "maison-entretien",
    stock: 56,
    rating: 4.6,
  },
  {
    id: "demo-11",
    name: "Gel douche aloe vera",
    description: "Gel douche hydratant pour toute la famille",
    price: 2.95,
    category: "Hygiene et beaute",
    categorySlug: "hygiene-beaute",
    stock: 110,
    rating: 4.5,
  },
  {
    id: "demo-12",
    name: "Couches bebe taille 4",
    description: "Couches confort x52 pour bebe 7-14kg",
    price: 16.9,
    category: "Bebe",
    categorySlug: "bebe",
    stock: 34,
    badge: "Nouveau",
    rating: 4.8,
  },
];
