"use client";

import React from "react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with SKG Pharma (+${SITE_CONFIG.whatsappNumber})`}
      className="group fixed bottom-3 right-2 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] p-2.5 sm:p-3.5 text-white shadow-xl shadow-emerald-950/25 transition-all duration-300 hover:bg-[#1ebe5d] hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative h-6 w-6"
          aria-hidden="true"
        >
          <path d="M16.01 3.2C8.96 3.2 3.24 8.91 3.24 15.96c0 2.25.59 4.45 1.71 6.39L3.13 28.8l6.6-1.73a12.74 12.74 0 0 0 6.28 1.65h.01c7.05 0 12.77-5.71 12.77-12.76 0-3.41-1.33-6.62-3.74-9.03A12.69 12.69 0 0 0 16.01 3.2Zm7.44 18.14c-.31.88-1.82 1.68-2.52 1.78-.65.1-1.48.14-2.38-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.25-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.23.01.55-.09.86.66.31.75 1.08 2.62 1.17 2.81.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.99 1.63 2.12 2.64 1.46 1.3 2.69 1.7 3.07 1.89.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.5-.32.85-.19.35.13 2.21 1.04 2.59 1.23.38.19.63.28.73.44.09.16.09.92-.22 1.8Z" />
        </svg>
      </span>
    </a>
  );
}
