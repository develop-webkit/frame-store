import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { getProduct, productImage, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return { title: "Not found" };
  return { title: p.title, description: p.description };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const more = (related.length ? related : products.filter((p) => p.slug !== product.slug)).slice(0, 4);

  return (
    <>
      <section className="container grid gap-10 py-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden bg-mist">
          <Image src={productImage(product, 1000, 1250)} alt={product.title} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>

        <div className="lg:py-4">
          <Link href="/shop" className="link-line text-xs uppercase tracking-widest text-ink/50">← Back to shop</Link>
          <p className="mt-5 text-xs uppercase tracking-widest text-ink/50">{product.category}</p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{product.title}</h1>
          <p className="mt-4 max-w-md text-ink/60">{product.description}</p>

          <div className="mt-8">
            <AddToCart product={product} />
          </div>

          <ul className="mt-10 space-y-2 border-t border-line pt-6 text-sm text-ink/60">
            <li>Giclée print on 240gsm archival matte paper</li>
            <li>Made to order — ships in 3–5 business days</li>
            <li>Free worldwide shipping &amp; 30-day returns</li>
          </ul>
        </div>
      </section>

      <section className="container py-14">
        <h2 className="text-2xl font-semibold">You may also like</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {more.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
