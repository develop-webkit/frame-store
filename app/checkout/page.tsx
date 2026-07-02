"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { cartSubtotal, useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const [mounted, setMounted] = useState(false);
  const [placed, setPlaced] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="container min-h-[50vh] py-20" />;

  if (placed) {
    return (
      <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <CheckCircle2 className="h-14 w-14 text-ink" />
        <h1 className="mt-6 text-3xl font-semibold">Order confirmed</h1>
        <p className="mt-3 max-w-sm text-ink/60">
          Thank you — your order <span className="font-medium text-ink">#FR-{Math.floor(100000 + Math.random() * 899999)}</span> is
          being prepared. A confirmation email is on its way.
        </p>
        <Link href="/shop" className="mt-8 rounded-full bg-ink px-7 py-3 text-sm text-paper">Continue shopping</Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <Link href="/shop" className="mt-6 rounded-full bg-ink px-7 py-3 text-sm text-paper">Browse prints</Link>
      </section>
    );
  }

  const subtotal = cartSubtotal(items);

  function placeOrder(e: FormEvent) {
    e.preventDefault();
    clear();
    setPlaced(true);
  }

  return (
    <section className="container grid gap-12 py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">Checkout</h1>
        <form onSubmit={placeOrder} className="mt-8 space-y-8">
          <fieldset>
            <legend className="text-xs uppercase tracking-widest text-ink/50">Contact</legend>
            <div className="mt-4">
              <Input label="Email" name="email" type="email" />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-xs uppercase tracking-widest text-ink/50">Shipping address</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Input label="First name" name="first" />
              <Input label="Last name" name="last" />
              <div className="sm:col-span-2"><Input label="Address" name="address" /></div>
              <Input label="City" name="city" />
              <Input label="Postal code" name="zip" />
              <div className="sm:col-span-2"><Input label="Country" name="country" /></div>
            </div>
          </fieldset>

          <button type="submit" className="w-full rounded-full bg-ink py-3.5 text-sm text-paper transition hover:bg-ink/90">
            Place order · {formatPrice(subtotal)}
          </button>
          <p className="text-center text-xs text-ink/40">Demo checkout — no payment is taken.</p>
        </form>
      </div>

      <aside className="h-fit border border-line bg-mist p-6">
        <h2 className="text-sm font-medium uppercase tracking-widest">Order summary</h2>
        <ul className="mt-5 space-y-4">
          {items.map((i) => (
            <li key={i.key} className="flex gap-4">
              <div className="relative h-20 w-16 flex-none overflow-hidden bg-paper">
                <Image src={i.image} alt={i.title} fill sizes="64px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-sm font-medium">{i.title}</p>
                <p className="text-xs text-ink/50">{i.size} · {i.frame} · Qty {i.qty}</p>
              </div>
              <p className="self-center text-sm">{formatPrice(i.price * i.qty)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between text-ink/60"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="flex justify-between text-ink/60"><span>Shipping</span><span>Free</span></div>
          <div className="flex justify-between pt-2 text-base font-medium"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
        </div>
      </aside>
    </section>
  );
}

function Input({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-ink/50">{label}</span>
      <input name={name} type={type} required className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-ink" />
    </label>
  );
}
