import Link from "@/components/SiteLink";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={"/products/" + p.slug} className="pack">
      <div>
        <Image src={p.image} alt="" fill sizes="(max-width:640px) 88vw, 30vw" />
      </div>
      <small>
        {p.division} / {p.category}
      </small>
      <h3>
        {p.name}
        <ArrowUpRight />
      </h3>
      <p>{p.packing}</p>
    </Link>
  );
}
