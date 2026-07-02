import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse all FRAME art & photography prints — filter by collection.",
};

export default function ShopPage({ searchParams }: { searchParams: { c?: string } }) {
  const category = searchParams.c;
  return (
    <section className="container py-14">
      <h1 className="text-3xl font-semibold sm:text-4xl">Shop all prints</h1>
      <p className="mt-3 max-w-md text-ink/60">
        Museum-quality art &amp; photography prints, made to order and framed to your taste.
      </p>
      <div className="mt-10">
        <ProductGrid key={category ?? "all"} initialCategory={category} />
      </div>
    </section>
  );
}
