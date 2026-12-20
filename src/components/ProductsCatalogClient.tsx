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
        <div
          className="division-picker"
          role="group"
          aria-label="Product range"
        >
          {DIVISIONS.map(({ value }) => (
            <button
              key={value}
              aria-pressed={division === value}
              onClick={() => updateUrl(value, "All", "All")}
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
