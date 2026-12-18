import { Category, Product } from "@/types";

export function getFeaturedProducts(productList: Product[]): Product[] {
  return productList.filter((product) => product.featured === true);
}

export function getProductsByCategory(
  productList: Product[],
  categorySlug: string
): Product[] {
  const normalizedSlug = categorySlug.trim().toLowerCase();
  if (!normalizedSlug || normalizedSlug === "all") {
    return [...productList];
  }
  return productList.filter(
    (product) => product.categorySlug.toLowerCase() === normalizedSlug
  );
}

export function findProductById(
  productList: Product[],
  id: string
): Product | undefined {
  return productList.find((product) => product.id === id);
}

export function formatPriceARS(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppQuoteUrl(
  phoneNumber: string,
  product: Pick<Product, "id" | "title" | "price">
): string {
  const cleanPhone = phoneNumber.trim().replace(/\D/g, "");
  const message = `Hola! Quisiera cotizar "${product.title}" ($${product.price}).`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getCategoryBySlug(
  categoryList: Category[],
  slug: string
): Category | undefined {
  return categoryList.find((category) => category.slug === slug);
}

export function filterProducts(
  productList: Product[],
  categorySlug: string,
  searchQuery: string
): Product[] {
  const normalizedCategory = categorySlug.trim().toLowerCase();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return productList.filter((product) => {
    const matchesCategory =
      normalizedCategory === "todos" ||
      normalizedCategory === "" ||
      product.categorySlug.toLowerCase() === normalizedCategory;

    const matchesSearch =
      normalizedQuery === "" ||
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });
}