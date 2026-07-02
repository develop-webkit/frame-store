"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { cartCount, useCart } from "@/store/cart";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?c=Landscape", label: "Landscape" },
  { href: "/shop?c=Abstract", label: "Abstract" },
  { href: "/shop?c=Architecture", label: "Architecture" },
];

export function Header() {
  const items = useCart((s) => s.items);
  const open = useCart((s) => s.open);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const count = mounted ? cartCount(items) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-[0.35em]">
          FRAME
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="link-line text-sm text-ink/70 transition hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={open}
          className="relative inline-flex items-center gap-2 text-sm"
          aria-label="Open cart"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[10px] font-medium text-paper">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
