"use client";

import React, { useState } from "react";
import { WHATSAPP_NUMBER } from "@/data/products";
import {
  buildContactWhatsAppUrl,
  validateQuoteRequest,
} from "@/lib/quote";

type FieldErrors = {
  customerName?: string[];
  phone?: string[];
  eventDate?: string[];
  message?: string[];
};

export function ContactQuoteForm() {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const result = validateQuoteRequest({
      customerName,
      phone,
      eventDate,
      message,
    });

    if (!result.success) {
      setGeneratedUrl(null);
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    const url = buildContactWhatsAppUrl(WHATSAPP_NUMBER, result.data);
    setGeneratedUrl(url);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white p-8 rounded-3xl border border-rose-100 shadow-lg space-y-5"
    >
      <div>
        <h3 className="text-2xl font-black text-gray-900">
          Pedí tu Presupuesto
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Completá los datos y armamos el mensaje listo para enviar por WhatsApp.
        </p>
      </div>

      <div>
        <label
          htmlFor="customerName"
          className="block text-sm font-bold text-gray-800 mb-1"
        >
          Nombre y apellido *
        </label>
        <input
          id="customerName"
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Ej. Lucía Gómez"
          className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-rose-500 focus:outline-none"
        />
        {errors.customerName?.[0] && (
          <p className="text-xs text-rose-600 mt-1">{errors.customerName[0]}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-bold text-gray-800 mb-1"
          >
            Teléfono (opcional)
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+54 9 11..."
            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-rose-500 focus:outline-none"
          />
          {errors.phone?.[0] && (
            <p className="text-xs text-rose-600 mt-1">{errors.phone[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="eventDate"
            className="block text-sm font-bold text-gray-800 mb-1"
          >
            Fecha estimada (opcional)
          </label>
          <input
            id="eventDate"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-rose-500 focus:outline-none"
          />
          {errors.eventDate?.[0] && (
            <p className="text-xs text-rose-600 mt-1">{errors.eventDate[0]}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-bold text-gray-800 mb-1"
        >
          Contanos sobre tu evento *
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tipo de evento, cantidad de invitados, zona..."
          className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-rose-500 focus:outline-none"
        />
        {errors.message?.[0] && (
          <p className="text-xs text-rose-600 mt-1">{errors.message[0]}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md transition-colors cursor-pointer"
      >
        Preparar Mensaje de WhatsApp
      </button>

      {generatedUrl && (
        <div className="p-4 rounded-2xl bg-green-50 border border-green-200 space-y-3">
          <p className="text-sm font-semibold text-green-900">
            ¡Listo! Tu consulta está validada y armada.
          </p>
          <a
            href={generatedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow transition-colors"
          >
            Enviar por WhatsApp
          </a>
        </div>
      )}
    </form>
  );
}
