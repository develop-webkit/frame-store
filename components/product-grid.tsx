"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "@/components/product-card";
import { products as ALL, type Category } from "@/lib/products";
import { cn } from "@/lib/utils";

const cats: (Category | "All")[] = ["All", "Landscape", "Abstract", "Architecture", "Monochrome", "Botanical"];

export function ProductGrid({ initialCategory }: { initialCategory?: string }) {
  const init = (cats as string[]).includes(initialCategory ?? "") ? (initialCategory as Category | "All") : "All";
  const [active, setActive] = useState<Category | "All">(init);
  const list = active === "All" ? ALL : ALL.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-line pb-5">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm transition",
              active === c ? "bg-ink text-paper" : "text-ink/60 hover:text-ink"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
            >
              <ProductCard product={p} priority={i < 4} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
