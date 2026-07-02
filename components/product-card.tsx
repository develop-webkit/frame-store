import Image from "next/image";
import Link from "next/link";
import { type Product, productImage } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <Image
          src={productImage(product, 700, 875)}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.bestseller && (
          <span className="absolute left-3 top-3 bg-paper px-2 py-1 text-[10px] uppercase tracking-widest">
            Bestseller
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-medium">{product.title}</p>
          <p className="text-xs text-ink/50">{product.category}</p>
        </div>
        <p className="text-sm">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
