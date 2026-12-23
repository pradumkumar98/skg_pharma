import { metadataFor } from "@/lib/seo";
import { ProductData } from "@/components/StructuredData";
export const dynamicParams = false;
import { ProductPoster } from "@/components/Showcase";
import { spotlights } from "@/data/spotlights";
import type { Metadata } from "next";
import Link from "@/components/SiteLink";
import Image from "next/image";
import { notFound } from "next/navigation";

import { PRODUCTS, getProductBySlug } from "@/data/products";
import { buildWhatsAppUrl } from "@/data/site";
import { PackGuide } from "@/components/PackGuide";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return metadataFor(
    "/products/" + product.slug,
    product.name + " – Pack details",
    product.name +
      " • " +
      product.subtitle +
      ". Pack size: " +
      product.packing +
      ".",
    product.image,
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const feature = spotlights.find((item) => item.slug === product.slug);
  const whatsappQuery = buildWhatsAppUrl(
    `Hello SKG Pharma team, I have a question about the label on ${product.name} (${product.packing}).`,
  );

  return (
    <>
      <ProductData product={product} />
      <section className="wash">
        <div className="wrap block-space split detail">
          <div>
            <nav aria-label="Breadcrumb" className="crumbs">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/products">Products</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{product.name}</span>
            </nav>
            {feature ? (
              <ProductPoster product={product} scene={feature.scene} large />
            ) : (
              <div className="relative bg-white rounded-2xl mt-6 aspect-square">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  preload
                  sizes="(max-width:960px) 90vw,42vw"
                  className="object-contain p-6"
                />
              </div>
            )}
            {feature && (
              <a
                className="more"
                download
                href={"/posters/" + product.slug + ".png"}
              >
                Download product poster ↓
              </a>
            )}
          </div>
          <div>
            <div className="kicker">
              {product.division} / {product.category}
            </div>
            <h1>{product.name}</h1>
            <p>{product.subtitle}</p>
            <h2 className="detail-label">Pack size</h2>
            {product.packing}
            <h2 className="detail-label">What is in {product.name}?</h2>
            {product.ingredientsPending ? (
              <div>
                {product.shortComposition}
                <p>
                  For the complete ingredient list and exact strengths, check
                  the current pack label or contact our team.
                </p>
              </div>
            ) : (
              <dl>
                {product.ingredients.map((i) => (
                  <div
                    key={i.name}
                    className="flex justify-between gap-3 border-b border-slate-200 py-2"
                  >
                    <dt>{i.name}</dt>
                    <dd>{i.strength ?? "See pack label"}</dd>
                  </div>
                ))}
              </dl>
            )}
            {feature && (
              <>
                <h2 className="detail-label">How the ingredients work</h2>
                <p>{feature.summary}</p>
                <div className="sources">
                  {feature.sources.map(([label, url]) => (
                    <a
                      className="more"
                      href={url}
                      key={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label} ↗
                    </a>
                  ))}
                </div>
              </>
            )}
            <div className="actions">
              <Link
                className="action"
                href={
                  "/contact-us?product=" +
                  encodeURIComponent(product.name) +
                  "#inquiry"
                }
              >
                Ask about this product
              </Link>
              <a className="more !mt-0" href={whatsappQuery}>
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </section>
      <PackGuide product={product.name} />
      <section className="wash">
        <div className="wrap block-space">
          <div className="kicker">Product support</div>
          <h2>Who can help?</h2>
          <div className="addresses">
            <div>
              <h3>Questions about your medicine</h3>
              <p>
                For advice about using {product.name}, speak with your doctor or
                pharmacist. Have the current pack with you so they can see the
                exact formulation and strength.
              </p>
              <Link className="more" href="/quality#report">
                Report a packaging issue →
              </Link>
              <Link className="more block" href="/patient-support#safety">
                Report a suspected side effect ↗
              </Link>
            </div>
            <div>
              <h3>Pharmacies and clinics</h3>
              <p>
                For documentation or a trade enquiry, include the product name,
                pack size and your organisation’s location.
              </p>
              <Link
                className="more"
                href={
                  "/contact-us?topic=trade&product=" +
                  encodeURIComponent(product.name) +
                  "#inquiry"
                }
              >
                Request trade quote →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
