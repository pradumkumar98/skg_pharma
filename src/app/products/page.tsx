import { PageData } from "@/components/PageData";
import { Suspense } from "react";
import {
  ProductsCatalogClient,
  ProductList,
} from "@/components/ProductsCatalogClient";
import { CatalogueData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/products");
export default function ProductsPage() {
  return (
    <>
      <PageData path="/products" />
      <CatalogueData />
      <Suspense fallback={<ProductList />}>
        <ProductsCatalogClient />
      </Suspense>
    </>
  );
}
