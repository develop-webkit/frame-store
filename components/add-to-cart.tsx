"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FRAMES, SIZES, type Product, productImage } from "@/lib/products";
import { useCart } from "@/store/cart";
import { cn, formatPrice } from "@/lib/utils";

export function AddToCart({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [sizeId, setSizeId] = useState<string>(SIZES[0].id);
  const [frameId, setFrameId] = useState<string>(FRAMES[0].id);
  const [qty, setQty] = useState(1);

  const size = SIZES.find((s) => s.id === sizeId)!;
  const frame = FRAMES.find((f) => f.id === frameId)!;
  const price = product.price + size.delta + frame.delta;

  function handleAdd() {
    add(
      {
        key: `${product.slug}|${size.id}|${frame.id}`,
        slug: product.slug,
        title: product.title,
        image: productImage(product, 300, 375),
        size: size.label.split(" — ")[0],
        frame: frame.label,
        price,
      },
      qty
    );
  }

  return (
    <div>
      <p className="text-2xl">{formatPrice(price)}</p>

      <div className="mt-8">
        <p className="text-xs uppercase tracking-widest text-ink/50">Size</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSizeId(s.id)}
              className={cn("border px-4 py-2 text-sm transition", sizeId === s.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink")}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs uppercase tracking-widest text-ink/50">Frame</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FRAMES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFrameId(f.id)}
              className={cn("border px-4 py-2 text-sm transition", frameId === f.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink")}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <div className="flex items-center border border-line">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-3" aria-label="Decrease quantity">
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-8 text-center">{qty}</span>
          <button type="button" onClick={() => setQty((q) => q + 1)} className="px-3 py-3" aria-label="Increase quantity">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 rounded-full bg-ink py-3.5 text-sm text-paper transition hover:bg-ink/90"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
