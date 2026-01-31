"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-green-800 mb-2">
          Message envoyé !
        </h3>
        <p className="text-green-700 mb-6">
          Merci pour votre message. Je vous répondrai dans les plus brefs délais.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-green-600 hover:text-green-800 underline transition-colors"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Web3Forms Configuration */}
      <input
        type="hidden"
        name="access_key"
        value="YOUR_ACCESS_KEY_HERE"
      />
      <input
        type="hidden"
        name="subject"
        value="Nouveau message depuis Rituel Beauté"
      />
      <input
        type="hidden"
        name="from_name"
        value="Site Rituel Beauté"
      />
      {/* Honeypot anti-spam */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
      />

      {/* Error Message */}
      {status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
          <p className="flex items-center gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Une erreur est survenue. Veuillez réessayer.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-charcoal mb-2"
          >
            Nom complet <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-3 rounded-xl border border-taupe-light/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            placeholder="Votre nom"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-charcoal mb-2"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 rounded-xl border border-taupe-light/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            placeholder="votre@email.com"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-charcoal mb-2"
        >
          Téléphone (optionnel)
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="w-full px-4 py-3 rounded-xl border border-taupe-light/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
          placeholder="06 12 34 56 78"
        />
      </div>
      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-medium text-charcoal mb-2"
        >
          Sujet <span className="text-red-500">*</span>
        </label>
        <select
          id="subject"
          name="subject_type"
          required
          className="w-full px-4 py-3 rounded-xl border border-taupe-light/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all bg-white"
        >
          <option value="">Choisissez un sujet</option>
          <option value="info">Demande d&apos;information</option>
          <option value="rdv">Question sur un rendez-vous</option>
          <option value="tarif">Question sur les tarifs</option>
          <option value="autre">Autre</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-charcoal mb-2"
        >
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 rounded-xl border border-taupe-light/50 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
          placeholder="Votre message..."
        />
      </div>
      <div className="text-center">
        <Button type="submit" variant="gold" disabled={status === "loading"}>
          {status === "loading" ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Envoi en cours...
            </span>
          ) : (
            "Envoyer le message"
          )}
        </Button>
      </div>
    </form>
  );
}
