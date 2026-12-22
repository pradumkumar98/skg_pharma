"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { buildWhatsAppUrl } from "@/data/site";

const CAREER_ENQUIRY = "Career enquiry";

const INQUIRY_TYPES = [
  "Product or label question",
  "Packaging concern",
  "Wholesale / Stockist Order",
  "PCD / Distribution Partnership",
  "Institutional / Clinic Supply",
  CAREER_ENQUIRY,
  "General Business Enquiry",
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") ?? "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [chosenType, setInquiryType] = useState<string | null>(null);
  const inquiryType =
    chosenType ??
    {
      clinic: "Institutional / Clinic Supply",
      trade: "Wholesale / Stockist Order",
      quality: "Packaging concern",
      partner: "PCD / Distribution Partnership",
      career: CAREER_ENQUIRY,
    }[searchParams.get("topic") ?? ""] ??
    INQUIRY_TYPES[0];
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const isCareerEnquiry = inquiryType === CAREER_ENQUIRY;
  const product = isCareerEnquiry ? "" : (selectedProduct ?? initialProduct);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          organization,
          inquiryType,
          product,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
      } else {
        setSuccessMsg(
          data.message || "Thank you! Your inquiry has been submitted.",
        );
        setName("");
        setPhone("");
        setEmail("");
        setOrganization("");
        setMessage("");
      }
    } catch {
      setError(
        "Network error while sending inquiry. Please try WhatsApp or call us.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (successMsg) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-slate-900">
          Enquiry sent
        </h3>
        <p className="mx-auto max-w-md text-sm text-slate-700">{successMsg}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setSuccessMsg(null)}
            className="inline-flex h-11 items-center rounded-xl border border-slate-300 bg-white px-5 text-xs font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            Send another enquiry
          </button>
          <a
            href={buildWhatsAppUrl(
              product
                ? `Hello SKG Pharma, I just submitted an inquiry regarding ${product}.`
                : undefined,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-xl bg-[#25D366] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1ebe5d]"
          >
            Chat on WhatsApp Now
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Kumar"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Mobile / WhatsApp Number <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Organisation (optional)
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Optional"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className={isCareerEnquiry ? "sm:col-span-2" : undefined}>
          <label
            htmlFor="contact-type"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Enquiry type
          </label>
          <select
            id="contact-type"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          >
            {INQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {!isCareerEnquiry && (
          <div>
            <label
              htmlFor="contact-product"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
            >
              Product name
            </label>
            <select
              id="contact-product"
              value={product}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
            >
              <option value="">Other or not sure</option>
              {PRODUCTS.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name} ({p.packing})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          {isCareerEnquiry ? "Qualifications and experience" : "Your question"}{" "}
          <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isCareerEnquiry
              ? "Share your city, qualifications, experience and the type of role you are interested in."
              : "How can we help? Please leave out personal medical information."
          }
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-brand-blue-dark disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send enquiry
          </>
        )}
      </button>
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}
    </form>
  );
}
