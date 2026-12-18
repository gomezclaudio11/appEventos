import { describe, expect, it } from "vitest";
import { categories, faqItems, galleryItems, products } from "./products";

describe("Integridad de datos del catálogo", () => {
  it("no contiene IDs duplicados en products, categories ni galleryItems", () => {
    const productIds = products.map((p) => p.id); // Toma el arreglo products y extrae solo sus id en un nuevo arreglo
    expect(new Set(productIds).size).toBe(productIds.length); //Un Set en JavaScript solo almacena valores únicos

    const categoryIds = categories.map((c) => c.id);
    expect(new Set(categoryIds).size).toBe(categoryIds.length);

    const categorySlugs = categories.map((c) => c.slug);
    expect(new Set(categorySlugs).size).toBe(categorySlugs.length);

    const galleryIds = galleryItems.map((g) => g.id);
    expect(new Set(galleryIds).size).toBe(galleryIds.length);
  });

  it("todo producto apunta a una categoría existente y tiene precio positivo", () => {
    const validSlugs = new Set(categories.map((c) => c.slug));

    for (const product of products) {
      expect(product.title.trim().length).toBeGreaterThan(0);
      expect(product.price).toBeGreaterThan(0);
      expect(validSlugs.has(product.categorySlug)).toBe(true);
    }
  });

  it("todos los ítems de FAQ tienen pregunta y respuesta no vacías", () => {
    for (const faq of faqItems) {
      expect(faq.question.trim().length).toBeGreaterThan(0);
      expect(faq.answer.trim().length).toBeGreaterThan(0);
    }
  });
});
/**
 DESCRIBE
  Es Un bloque que crea una suite (un grupo lógico de pruebas relacionadas). 

expect
    es una función que se utiliza para realizar afirmaciones sobre el valor que se está 
    probando.
    Aserciones

    const validSlugs = new Set(categories.map((c) => c.slug));
Crea un conjunto de valores únicos a partir de esos slugs. Hacer esto antes del bucle for 
 evita volver a construir la lista de slugs en cada iteración y permite consultar 
 existencia de forma rápida y clara con .has(...).

 .trim() elimina los espacios en blanco al inicio y al final del string sin modificar el 
 original. Así, un título como "   " (solo espacios) queda como "" y su .length es 0.
 
 */