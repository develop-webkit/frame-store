import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PackageCheck, Recycle, Truck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { pic } from "@/lib/utils";

const categories = [
  { name: "Landscape", seed: "coast-7" },
  { name: "Abstract", seed: "amber-33" },
  { name: "Architecture", seed: "arch-21" },
  { name: "Monochrome", seed: "mono-3" },
];

const perks = [
  { icon: PackageCheck, title: "Museum quality", desc: "Giclée printed on 240gsm archival matte paper." },
  { icon: Truck, title: "Free worldwide shipping", desc: "On every order, carefully packed to arrive safe." },
  { icon: Recycle, title: "Made to order", desc: "Printed on demand to reduce waste — never overstocked." },
];

export default function Home() {
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="container grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-ink/50">Art &amp; Photography Prints</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-6xl">
            Art for the spaces you live in
          </h1>
          <p className="mt-6 max-w-md text-ink/60">
            Museum-quality prints from independent artists and photographers — made to order,
            framed to your taste, and shipped worldwide.
          </p>
          <div className="mt-9 flex items-center gap-4">
            <Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm text-paper transition hover:bg-ink/90">
              Shop prints <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/shop?c=Abstract" className="link-line text-sm">Browse collections</Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/5] overflow-hidden bg-mist">
            <Image src={pic("aurora-12", 900, 1125)} alt="Featured print" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      {/* Categories */}
      <section className="container py-14">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <Link href={`/shop?c=${c.name}`} className="group relative block aspect-square overflow-hidden bg-mist">
                <Image src={pic(c.seed, 500, 500)} alt={c.name} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-ink/25 transition group-hover:bg-ink/35" />
                <span className="absolute inset-0 flex items-center justify-center text-lg font-medium text-paper">{c.name}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="container py-14">
        <Reveal className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold sm:text-3xl">Bestsellers</h2>
          <Link href="/shop" className="link-line text-sm text-ink/60 hover:text-ink">View all</Link>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {bestsellers.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProductCard product={p} priority={i < 2} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Perks */}
      <section className="border-y border-line bg-mist py-16">
        <div className="container grid gap-10 sm:grid-cols-3">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <p.icon className="h-6 w-6" />
              <h3 className="mt-4 font-medium">{p.title}</h3>
              <p className="mt-2 text-sm text-ink/60">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative my-16">
        <div className="relative h-[360px] w-full overflow-hidden sm:h-[440px]">
          <Image src={pic("arch-21", 1600, 700)} alt="Gallery wall" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-paper">
            <h2 className="max-w-xl text-3xl font-semibold sm:text-4xl">Build your gallery wall</h2>
            <p className="mt-3 max-w-md text-paper/80">Mix sizes and frames to create a wall that&apos;s entirely your own.</p>
            <Link href="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3 text-sm text-ink transition hover:bg-paper/90">
              Start shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
