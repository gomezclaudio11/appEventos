import { describe, expect, it } from "vitest";
import { categories, products, WHATSAPP_NUMBER } from "@/data/products";
import {
  buildWhatsAppQuoteUrl,
  filterProducts,
  findProductById,
  getCategoryBySlug,
  getFeaturedProducts,
  getProductsByCategory,
} from "./catalog";

describe("getFeaturedProducts", () => {
  it("devuelve solo los productos marcados explícitamente con featured: true", () => {
    const featured = getFeaturedProducts(products);

    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((item) => item.featured === true)).toBe(true);
    expect(featured.some((item) => item.id === "living-caña-boho")).toBe(false);
  });

  it("devuelve un array vacío si no hay productos destacados", () => {
    expect(getFeaturedProducts([{ ...products[0], featured: false }])).toEqual([]);
  });
});

describe("getProductsByCategory", () => {
  it("filtra correctamente por categorySlug", () => {
    const plazas = getProductsByCategory(products, "alquiler-plazas");

    expect(plazas).toHaveLength(2);
    expect(plazas.map((p) => p.id)).toEqual([
      "plaza-nordica",
      "plaza-granja",
    ]);
  });

  it("devuelve todos los productos si el slug está vacío o es 'all'", () => {
    expect(getProductsByCategory(products, "")).toHaveLength(products.length);
    expect(getProductsByCategory(products, "all")).toHaveLength(products.length);
  });

  it("devuelve array vacío si la categoría no existe", () => {
    expect(getProductsByCategory(products, "categoria-inexistente")).toEqual([]);
  });
});

describe("findProductById y getCategoryBySlug", () => {
  it("encuentra un producto por su id exacto y devuelve undefined si no existe", () => {
    const found = findProductById(products, "castillo-blanco-inflable");
    expect(found?.title).toBe("Castillo Blanco Inflable Premium");
    expect(findProductById(products, "no-existe")).toBeUndefined();
  });

  it("encuentra una categoría por su slug", () => {
    const cat = getCategoryBySlug(categories, "mobiliario-rental");
    expect(cat?.name).toBe("Mobiliario & Rental");
  });
});

describe("buildWhatsAppQuoteUrl", () => {
  it("genera una URL wa.me válida con el mensaje codificado", () => {
    const url = buildWhatsAppQuoteUrl(WHATSAPP_NUMBER, products[0]);

    expect(url).toMatch(/^https:\/\/wa\.me\/5491130098333\?text=/);
    expect(decodeURIComponent(url)).toContain(products[0].title);
    expect(decodeURIComponent(url)).toContain(String(products[0].price));
  });
});

//CASOS BORDES
describe("getProductsByCategory - casos borde", () => {
  it("ignora mayúsculas y minúsculas en categorySlug", () => {
    const upper = getProductsByCategory(products, "ALQUILER-PLAZAS");
    const mixed = getProductsByCategory(products, "AlQuiLeR-PlAzAs");

    expect(upper).toEqual(getProductsByCategory(products, "alquiler-plazas"));
    expect(mixed).toHaveLength(2);
  });

  it("maneja espacios al inicio o final y cadenas con solo espacios", () => {
    const withSpaces = getProductsByCategory(products, "  kits-deco  ");
    expect(withSpaces.map((p) => p.id)).toEqual(["kit-deco-dinos"]);

    // Con la implementación actual, "   " normalizado queda "" y devuelve todos los productos
    expect(getProductsByCategory(products, "   ")).toHaveLength(products.length);
  });
});

describe("findProductById y getCategoryBySlug - casos borde", () => {
  it("es sensible a mayúsculas/minúsculas y a espacios sobrantes si no se normalizan", () => {
    expect(findProductById(products, "PLAZA-NORDICA")).toBeUndefined();
    expect(findProductById(products, " plaza-nordica ")).toBeUndefined();
    expect(getCategoryBySlug(categories, "MOBILIARIO-RENTAL")).toBeUndefined();
  });
});

describe("buildWhatsAppQuoteUrl - números con símbolos y espacios", () => {
  it("limpia símbolos como +, -, espacios y paréntesis del número telefónico", () => {
    const urlConSimbolos = buildWhatsAppQuoteUrl(
      " +54 (911) 3009-8333 ",
      products[0]
    );
    const urlLimpia = buildWhatsAppQuoteUrl(WHATSAPP_NUMBER, products[0]);

    expect(urlConSimbolos).toBe(urlLimpia);
    expect(urlConSimbolos).toContain("https://wa.me/5491130098333?text=");
  });

  it("codifica caracteres especiales del título como tildes y símbolos", () => {
    const url = buildWhatsAppQuoteUrl("+54 9 11 3009-8333", {
      id: "living-caña-boho",
      title: "Living de Caña Línea Boho",
      price: 150000,
    });
    
    const parsedUrl = new URL(url);
    expect(parsedUrl.origin + parsedUrl.pathname).toBe("https://wa.me/5491130098333");
    expect(parsedUrl.searchParams.get("text")).toBe(
      'Hola! Quisiera cotizar "Living de Caña Línea Boho" ($150000).'
    );
  });
});

describe("filterProducts", () => {
  it("filtra por categoría y consulta de búsqueda simultáneamente", () => {
    const result = filterProducts(products, "alquiler-plazas", "granja");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("plaza-granja");
  });

  it("devuelve todos si la categoría es 'todos' y la búsqueda está vacía", () => {
    const result = filterProducts(products, "todos", "");
    expect(result).toHaveLength(products.length);
  });

  it("busca por descripción y título sin distinción de mayúsculas", () => {
    const result = filterProducts(products, "todos", "CASTILLO");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("castillo-blanco-inflable");
  });
});