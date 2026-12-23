import Image from "next/image";
import Link from "@/components/SiteLink";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProductBySlug, type Product } from "@/data/products";
import { spotlights } from "@/data/spotlights";

export function ProductPoster({
  product,
  scene,
  large = false,
}: {
  product: Product;
  scene: string;
  large?: boolean;
}) {
  const sizes = large
    ? "(max-width:960px) 90vw,45vw"
    : "(max-width:800px) 90vw,30vw";
  return (
    <div className={"studio " + scene}>
      <Image
        src={"/images/" + scene + ".webp"}
        alt=""
        fill
        sizes={sizes}
        preload={large}
      />
      <Image
        className="studio-product"
        src={product.image}
        alt={product.name + " packaging"}
        fill
        sizes={sizes}
        preload={large}
      />
    </div>
  );
}

export function Showcase() {
  return (
    <section id="featured" className="wrap block-space showcase">
      <div className="kicker">The SKG Pharma range</div>
      <h2>Featured products</h2>
      <div className="shelf">
        {spotlights.map((item) => {
          const product = getProductBySlug(item.slug);
          if (!product) return null;
          return (
            <Link
              href={"/products/" + product.slug}
              key={item.slug}
              className="spotlight"
            >
              <ProductPoster product={product} scene={item.scene} />
              <div className="caption">
                <span>{item.label}</span>
                <h3>{product.name}</h3>
                <p>{item.summary}</p>
                <strong>
                  View product <ArrowUpRight size={18} />
                </strong>
              </div>
            </Link>
          );
        })}
      </div>
      <Link className="action" href="/products">
        All products <ArrowRight size={19} />
      </Link>
    </section>
  );
}
