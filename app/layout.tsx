import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "FRAME — Art & Photography Prints",
    template: "%s — FRAME",
  },
  description:
    "FRAME is a modern print shop for curated art & photography. Museum-quality prints, made to order and shipped worldwide.",
  keywords: ["art prints", "photography prints", "wall art", "e-commerce", "framed prints"],
  openGraph: {
    title: "FRAME — Art & Photography Prints",
    description: "Museum-quality prints, made to order.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
