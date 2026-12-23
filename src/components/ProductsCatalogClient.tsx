"use client";

import Image from "next/image";
import Link from "@/components/SiteLink";
import { Search, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Partner } from "./Editorial";
import { useSearchParams } from "next/navigation";

import {
  PRODUCTS,
  DIVISIONS,
  DOSAGE_FORMS,
  type ProductDivision,
  type DosageForm,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const rangeNames = {
  All: "All products",
  Allopathic: "Medicines",
  Herbal: "Herbal & Ayurvedic",
  Nutraceutical: "Nutrition",
};
const arrangements = {
  All: ["calci-k27-softgel", "lycomin-v-syrup", "maxazyme-plus-syrup"],
  Allopathic: ["anamol-p-tablets", "maxazyme-plus-syrup", "gd-rex-syrup"],
  Herbal: ["gasozyl-plus-syrup", "liveron-syrup", "zeerex-cough-syrup"],
  Nutraceutical: ["calci-k27-softgel", "lycomin-v-syrup", "irrovit-plus-syrup"],
};
const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));

function searchWords(value: string) {
  return value.toLowerCase().match(/[a-z]+|\d+(?:\.\d+)?/g) ?? [];
}

const searchableProducts = PRODUCTS.map((product) => {
  const fields = [
    product.name,
    product.subtitle,
    product.shortComposition,
    ...product.ingredients.map(({ name, strength }) => `${name} ${strength ?? ""}`),
  ];
  const words = searchWords(fields.join(" "));
  return {
    product,
    text: words.join(" "),
    compactName: searchWords(product.name).join(""),
    words: new Set(words),
  };
});

function updateUrl(changes: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== window.location.href) {
    window.history.replaceState(null, "", url);
  }
}

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();

  const division =
    (searchParams.get("division") as ProductDivision | "All") || "All";
  const form = (searchParams.get("form") as DosageForm | "All") || "All";
  const category = searchParams.get("category") || "All";
  const query = searchParams.get("q") ?? "";

  return <ProductList division={division} form={form} category={category} query={query} />;
}

export function ProductList({
  division = "All",
  form = "All",
  category = "All",
  query = "",
}: {
  division?: ProductDivision | "All";
  form?: DosageForm | "All";
  category?: string;
  query?: string;
}) {
  const searchInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const input = searchInput.current;
    // Next updates search params in a transition, so read the current URL before syncing the input.
    const currentQuery = new URLSearchParams(window.location.search).get("q") ?? "";
    if (input && input.value !== currentQuery) input.value = currentQuery;
  }, [query]);

  const terms = searchWords(query);
  const filtered = searchableProducts.filter(
    ({ product, text, compactName, words }) =>
      (division === "All" || product.division === division) &&
      (form === "All" || product.form === form) &&
      (category === "All" || product.category === category) &&
      terms.every((term) =>
        /^\d/.test(term)
          ? words.has(term)
          : text.includes(term) || compactName.includes(term),
      ),
  );

  const clearAll = () => {
    updateUrl({ q: "", division: "", form: "", category: "" });
    searchInput.current?.focus();
  };

  return (
    <>
      <section className="wash">
        <div className="wrap block-space split catalogue">
          <div>
            <div className="kicker">SKG Pharma</div>
            <h1>Our product range</h1>
            <p>
              Explore medicines, Ayurvedic formulations and nutritional
              supplements from SKG Pharma. Select a pack to see its ingredients
              and available size.
            </p>
          </div>
          <div className="portfolio-stage" key={division}>
            {(Array.isArray(arrangements[division])
              ? arrangements[division]
              : arrangements.All
            ).map((slug) => (
              <Image
                key={slug}
                alt=""
                src={"/images/products/" + slug + ".webp"}
                width={520}
                height={520}
                sizes="(max-width:960px) 36vw,20vw"
                preload
              />
            ))}
          </div>
        </div>
      </section>
      <section className="wrap py-12">
        <div className="catalogue-search" role="search" aria-label="Product catalogue">
          <label htmlFor="catalogue-query">Search by brand or ingredient</label>
          <div className="catalogue-search-field">
            <Search size={19} aria-hidden="true" />
            <input
              id="catalogue-query"
              ref={searchInput}
              type="search"
              name="q"
              autoComplete="off"
              defaultValue={query}
              placeholder="e.g. CEFIDOX-200 or cefpodoxime"
              onChange={(e) => updateUrl({ q: e.target.value })}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  updateUrl({ q: "" });
                  searchInput.current?.focus();
                }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div
          className="division-picker"
          role="group"
          aria-label="Product range"
        >
          {DIVISIONS.map(({ value }) => (
            <button
              key={value}
              aria-pressed={division === value}
              onClick={() => updateUrl({ division: value === "All" ? "" : value, form: "", category: "" })}
            >
              {rangeNames[value]}
            </button>
          ))}
        </div>
        <div className="filters">
          <select
            aria-label="Dosage form"
            value={form}
            onChange={(e) =>
              updateUrl({ form: e.target.value === "All" ? "" : e.target.value })
            }
          >
            {DOSAGE_FORMS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => updateUrl({ category: e.target.value === "All" ? "" : e.target.value })}
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button onClick={clearAll}>Reset search and filters</button>
        </div>
        <p className="mt-6" role="status">
          {filtered.length === PRODUCTS.length
            ? "All products"
            : filtered.length === 1
              ? "1 matching product"
              : filtered.length + " matching products"}
        </p>
        {filtered.length ? (
          <div className="tiles">
            {filtered.map(({ product }) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <h2 className="text-2xl font-bold">
              No matching products
            </h2>
            <p className="mt-2">Try a different brand or ingredient, or reset the filters.</p>
            <Link href="/contact-us#inquiry" className="more mr-6">
              Ask about a pack →
            </Link>
            <button onClick={clearAll} className="more">
              Show all products
            </button>
          </div>
        )}
      </section>
      <Partner />
    </>
  );
}
