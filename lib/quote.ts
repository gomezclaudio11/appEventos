import { z } from "zod";

export const quoteRequestSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Teléfono inválido")
    .optional()
    .or(z.literal("")),
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Usa el formato YYYY-MM-DD")
    .optional()
    .or(z.literal("")),
  productId: z.string().trim().min(1).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más sobre tu evento (mínimo 10 caracteres)")
    .max(500, "El mensaje no puede superar los 500 caracteres"),
});

export type QuoteRequestInput = z.input<typeof quoteRequestSchema>;
export type QuoteRequestData = z.output<typeof quoteRequestSchema>;

export function validateQuoteRequest(rawInput: unknown) {
  return quoteRequestSchema.safeParse(rawInput);
}

export function buildContactWhatsAppUrl(
  whatsappNumber: string,
  data: QuoteRequestData
): string {
  const cleanPhone = whatsappNumber.trim().replace(/\D/g, "");
  const lines = [
    "¡Hola! Quiero consultar por un evento.",
    `Nombre: ${data.customerName}`,
    data.eventDate ? `Fecha estimada: ${data.eventDate}` : null,
    data.phone ? `Teléfono: ${data.phone}` : null,
    `Detalle: ${data.message}`,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}
