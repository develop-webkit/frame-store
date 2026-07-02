import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="container grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="text-lg font-semibold tracking-[0.35em]">FRAME</p>
          <p className="mt-4 max-w-xs text-sm text-ink/60">
            Curated art &amp; photography prints, made to order and shipped worldwide.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-ink/50">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/shop" className="link-line text-ink/70 hover:text-ink">All prints</Link></li>
            <li><Link href="/shop?c=Landscape" className="link-line text-ink/70 hover:text-ink">Landscape</Link></li>
            <li><Link href="/shop?c=Abstract" className="link-line text-ink/70 hover:text-ink">Abstract</Link></li>
            <li><Link href="/shop?c=Monochrome" className="link-line text-ink/70 hover:text-ink">Monochrome</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-ink/50">Help</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            <li>Shipping &amp; returns</li>
            <li>Framing guide</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink/50 sm:flex-row">
          <p>© {new Date().getFullYear()} FRAME. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Zustand &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
