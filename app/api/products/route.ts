import { NextRequest } from "next/server";
import { getProducts, createProduct } from "@/app/lib/services/products";
import { 
  successResponse,
  errorResponse, 
  createdResponse 
} from "@/app/lib/utils/response";
import { handleApiError } from "@/app/lib/utils/errors";
import { SUPERMARKET_DEMO_PRODUCTS } from "@/app/lib/supermarket";

// ==========================================
// GET /api/products
// ==========================================

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const filters = {
      category: searchParams.get("category") || undefined,
      minPrice: searchParams.get("minPrice")
        ? parseFloat(searchParams.get("minPrice")!)
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? parseFloat(searchParams.get("maxPrice")!)
        : undefined,
      search: searchParams.get("search") || undefined,
      inStock: searchParams.get("inStock") === "true",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!) : 1,
      limit: searchParams.get("limit")
        ? parseInt(searchParams.get("limit")!)
        : 12,
    };

    try {
      const result = await getProducts(filters);

      return successResponse(result.products);
    } catch (dbError) {
      // Fallback sur les données démo si DB non disponible
      let filtered = SUPERMARKET_DEMO_PRODUCTS;

      if (filters.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(search) ||
            p.description.toLowerCase().includes(search)
        );
      }

      if (filters.category) {
        filtered = filtered.filter((p) => p.categorySlug === filters.category);
      }

      if (filters.minPrice !== undefined) {
        filtered = filtered.filter((p) => p.price >= filters.minPrice!);
      }

      if (filters.maxPrice !== undefined) {
        filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
      }

      if (filters.inStock) {
        filtered = filtered.filter((p) => p.stock > 0);
      }

      return successResponse(filtered);
    }
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}

// ==========================================
// POST /api/products
// ==========================================

export async function POST(request: NextRequest) {
  try {
    // Vérifier l'authentification et les droits (admin/pharmacist)
    // TODO: Implémenter après l'authentification

    const data = await request.json();

    const product = await createProduct({
      sku: data.sku,
      name: data.name,
      description: data.description,
      price: data.price,
      category: data.category,
      stock: data.stock,
      dosage: data.dosage,
      form: data.form,
      activeIngredient: data.activeIngredient,
      manufacturer: data.manufacturer,
      requiresRx: data.requiresRx || false,
      image: data.image,
    });

    return createdResponse(product, "Product created successfully");
  } catch (error) {
    const { status, body } = handleApiError(error);
    return errorResponse(body.error, status, body.code);
  }
}
