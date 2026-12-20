"use client";

import Image from "next/image";
import { Partner } from "./Editorial";
import { useSearchParams, useRouter } from "next/navigation";

import {
  PRODUCTS,
  DIVISIONS,
  DOSAGE_FORMS,
  type ProductDivision,
  type DosageForm,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();

  const division =
    (searchParams.get("division") as ProductDivision | "All") || "All";
  const form = (searchParams.get("form") as DosageForm | "All") || "All";
  const category = searchParams.get("category") || "All";

  return <ProductList division={division} form={form} category={category} />;
}

export function ProductList({
  division = "All",
  form = "All",
  category = "All",
}: {
  division?: ProductDivision | "All";
  form?: DosageForm | "All";
  category?: string;
}) {
  const router = useRouter();
  const updateUrl = (
    nextDiv: ProductDivision | "All",
    nextForm: DosageForm | "All",
    nextCat: string,
  ) => {
    const params = new URLSearchParams();

    if (nextDiv !== "All") params.set("division", nextDiv);
    if (nextForm !== "All") params.set("form", nextForm);
    if (nextCat !== "All") params.set("category", nextCat);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const filtered = PRODUCTS.filter(
    (p) =>
      (division === "All" || p.division === division) &&
      (form === "All" || p.form === form) &&
      (category === "All" || p.category === category),
  );

  const clearAll = () => {
    router.replace("/products", { scroll: false });
  };

  return (
    <>
      <section className="wash">
        <div className="wrap block-space split catalogue">
          <div>
            <div className="kicker">SKG Pharma</div>
            <h1>Our products</h1>
            <p>
              Browse our medicines, herbal formulations and nutritional
              supplements. Each product page includes a pack photo, pack size
              and ingredient information.
            </p>
          </div>
          <Image
            src="/images/pack-support.webp"
            preload
            alt="A pharmacist showing a customer a medicine carton"
            width={960}
            height={600}
            sizes="(max-width:960px) 90vw,45vw"
          />
        </div>
      </section>
      <section className="wrap py-12">
        <div className="filters">
          <select
            aria-label="Division"
            value={division}
            onChange={(e) =>
              updateUrl(e.target.value as ProductDivision, form, category)
            }
          >
            {DIVISIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Dosage form"
            value={form}
            onChange={(e) =>
              updateUrl(division, e.target.value as DosageForm, category)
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
            onChange={(e) => updateUrl(division, form, e.target.value)}
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button onClick={clearAll}>Clear filters</button>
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
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <h2 className="text-2xl font-bold">
              No products match these filters
            </h2>
            <a href="/contact-us#inquiry" className="more mr-6">
              Ask about a pack →
            </a>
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
