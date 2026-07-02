<h1 align="center">🖼️ FRAME — E-commerce Store</h1>

<p align="center">
  A modern, fully-featured e-commerce storefront for art &amp; photography prints — with a working
  cart, product variants, and checkout. Built with <b>Next.js 14</b>, <b>TypeScript</b>,
  <b>Tailwind CSS</b>, <b>Zustand</b>, and <b>Framer Motion</b>.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-14-000000?style=flat&logo=nextdotjs" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white" />
  <img alt="Zustand" src="https://img.shields.io/badge/Zustand-2D3748?style=flat" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat&logo=framer&logoColor=white" />
</p>

<p align="center">
  <a href="#-live-demo"><b>Live Demo</b></a> ·
  <a href="#-features"><b>Features</b></a> ·
  <a href="#-getting-started"><b>Getting Started</b></a>
</p>

---

## 🔗 Live Demo

> **[🚀 View the live demo](https://REPLACE-WITH-YOUR-VERCEL-URL.vercel.app)**  ← _deploy to Vercel and drop your URL here_

> _Tip: add a screenshot/GIF to `public/preview.png` and reference it here._

## 🛒 Features

- **Full shopping flow** — browse → product page → add to cart → cart drawer → checkout → confirmation
- **Persistent cart** with **Zustand** + `localStorage` — survives refreshes and navigation
- **Product variants** — size and frame options that update the price live
- **Slide-out cart drawer** with quantity controls, line totals, and running subtotal (Framer Motion)
- **Filterable shop** with animated `layout` transitions between collections
- **Dynamic product pages** (`/product/[slug]`) — statically generated with per-page metadata
- **Checkout** with an order summary and an animated confirmation screen
- **`next/image`** optimization, fully **responsive**, and **accessible**
- ⚡ Statically pre-rendered for speed

## 🧭 Routes

| Route              | Description                                   |
| ------------------ | --------------------------------------------- |
| `/`                | Home — hero, collections, bestsellers, perks  |
| `/shop`            | Product grid with animated category filtering |
| `/product/[slug]`  | Product detail with variant selection         |
| `/checkout`        | Checkout form, order summary, confirmation    |

## 🧱 Tech Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · **Zustand** (cart state) · Framer Motion · next/image · lucide-react

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## 📂 Structure

```
app/                     # routes: home, shop, product/[slug], checkout
components/              # header, cart-drawer, product-card, product-grid, add-to-cart…
store/cart.ts            # Zustand cart store (persisted)
lib/products.ts          # product catalogue + size/frame options
lib/utils.ts             # cn(), price formatting, image helper
```

## 🖼️ Images

Product imagery is served via [picsum.photos](https://picsum.photos) through `next/image`. Swap the
seeds in `lib/products.ts` for your own product photography.

## 📄 License

[MIT](LICENSE) © Nabeel Yaseen — [nabeelyaseen.com](https://nabeelyaseen.com)
