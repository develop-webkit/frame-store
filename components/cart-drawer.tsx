"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { cartSubtotal, useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, close, remove, setQty } = useCart();
  const subtotal = cartSubtotal(items);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-ink/40"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-paper"
          >
            <div className="flex items-center justify-between border-b border-line p-5">
              <h2 className="text-sm font-medium uppercase tracking-widest">Your cart ({items.length})</h2>
              <button type="button" onClick={close} aria-label="Close cart">
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="text-ink/60">Your cart is empty.</p>
                <button type="button" onClick={close} className="rounded-full bg-ink px-6 py-2.5 text-sm text-paper">
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="no-scrollbar flex-1 overflow-y-auto p-5">
                  <ul className="space-y-5">
                    {items.map((i) => (
                      <li key={i.key} className="flex gap-4">
                        <div className="relative h-24 w-20 flex-none overflow-hidden bg-mist">
                          <Image src={i.image} alt={i.title} fill sizes="80px" className="object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <p className="text-sm font-medium">{i.title}</p>
                            <button type="button" onClick={() => remove(i.key)} aria-label="Remove">
                              <X className="h-4 w-4 text-ink/40 hover:text-ink" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-xs text-ink/50">{i.size} · {i.frame}</p>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center border border-line">
                              <button type="button" onClick={() => setQty(i.key, i.qty - 1)} className="px-2 py-1" aria-label="Decrease">
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-6 text-center text-sm">{i.qty}</span>
                              <button type="button" onClick={() => setQty(i.key, i.qty + 1)} className="px-2 py-1" aria-label="Increase">
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="text-sm">{formatPrice(i.price * i.qty)}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-line p-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-ink/60">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink/50">Shipping &amp; taxes calculated at checkout.</p>
                  <Link
                    href="/checkout"
                    onClick={close}
                    className="mt-4 block rounded-full bg-ink py-3 text-center text-sm text-paper transition hover:bg-ink/90"
                  >
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
