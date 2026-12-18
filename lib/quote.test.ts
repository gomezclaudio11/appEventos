import { describe, expect, it } from "vitest";
import { validateQuoteRequest } from "./quote";

describe("validateQuoteRequest", () => {
  it("acepta una solicitud válida y recorta espacios sobrantes", () => {
    const result = validateQuoteRequest({
      customerName: "  Lucía Gómez  ",
      phone: " +54 9 11 3009-8333 ",
      eventDate: "2027-02-15",
      productId: "plaza-nordica",
      message: "  Hola, quiero consultar disponibilidad para un cumpleaños de 3 años.  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.customerName).toBe("Lucía Gómez");
      expect(result.data.message).toBe(
        "Hola, quiero consultar disponibilidad para un cumpleaños de 3 años."
      );
    }
  });

  it("rechaza un nombre demasiado corto o vacío", () => {
    const result = validateQuoteRequest({
      customerName: "A",
      message: "Quiero pedir presupuesto para un evento infantil el próximo mes.",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const nameErrors = result.error.flatten().fieldErrors.customerName;
      expect(nameErrors).toBeDefined();
      expect(nameErrors?.length).toBeGreaterThan(0);
    }
  });

  it("rechaza un mensaje corto o con formato de fecha inválido", () => {
    const result = validateQuoteRequest({
      customerName: "Martín",
      eventDate: "15/02/2027",
      message: "Muy corto",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;
      expect(fields.eventDate).toBeDefined();
      expect(fields.message).toBeDefined();
    }
  });
});
