import { pic } from "@/lib/utils";

export type Category = "Landscape" | "Abstract" | "Architecture" | "Monochrome" | "Botanical";

export interface Product {
  slug: string;
  title: string;
  category: Category;
  price: number; // base price in cents
  seed: string;
  description: string;
  bestseller?: boolean;
}

export const SIZES = [
  { id: "s", label: 'Small — 8×10"', delta: 0 },
  { id: "m", label: 'Medium — 18×24"', delta: 3000 },
  { id: "l", label: 'Large — 24×36"', delta: 7000 },
] as const;

export const FRAMES = [
  { id: "none", label: "No frame", delta: 0 },
  { id: "oak", label: "Oak", delta: 4000 },
  { id: "black", label: "Black", delta: 4000 },
] as const;

export const products: Product[] = [
  { slug: "aurora-drift", title: "Aurora Drift", category: "Landscape", price: 4500, seed: "aurora-12", description: "A quiet study of northern light dissolving into the horizon. Printed on 240gsm archival matte paper.", bestseller: true },
  { slug: "coastal-fog", title: "Coastal Fog", category: "Landscape", price: 4200, seed: "coast-7", description: "Soft sea mist over a still shoreline — a calming presence for any wall.", bestseller: true },
  { slug: "concrete-lines", title: "Concrete Lines", category: "Architecture", price: 4800, seed: "arch-21", description: "Brutalist geometry captured in raw morning light. A bold, graphic statement piece." },
  { slug: "still-mono", title: "Still, in Mono", category: "Monochrome", price: 3900, seed: "mono-3", description: "A minimalist monochrome composition that draws the eye and quiets the room.", bestseller: true },
  { slug: "forest-hush", title: "Forest Hush", category: "Botanical", price: 4300, seed: "forest-9", description: "Layered greens and filtered light — bring a breath of the outdoors inside." },
  { slug: "amber-abstract", title: "Amber Abstract", category: "Abstract", price: 5200, seed: "amber-33", description: "Warm, gestural colour fields that shift with the light through the day." },
  { slug: "dune-study", title: "Dune Study", category: "Landscape", price: 4600, seed: "dune-4", description: "Wind-sculpted sand in soft, tonal gradients. Understated and warm." },
  { slug: "glass-facade", title: "Glass Façade", category: "Architecture", price: 5000, seed: "glass-18", description: "Reflections fracture across a modern façade — a study in light and structure." },
  { slug: "paper-shapes", title: "Paper Shapes", category: "Abstract", price: 4100, seed: "paper-27", description: "Playful cut-paper forms in a restrained, contemporary palette." },
  { slug: "leaf-index", title: "Leaf Index", category: "Botanical", price: 3800, seed: "leaf-15", description: "A botanical index of pressed forms, catalogued with quiet precision." },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productImage(p: Product, w = 800, h = 1000) {
  return pic(p.seed, w, h);
}
