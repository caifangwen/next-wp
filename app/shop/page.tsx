import { getProducts } from "@/lib/catalog";
import { Catalog } from "@/components/store/catalog";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "All objects · SHIWU", alternates: { canonical: "/shop" } };
export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const products = await getProducts(), { category } = await searchParams;
  const initial = category && products.some((product) => product.category === category) ? category : "All objects";
  return <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14"><p className="mb-3 text-[10px] tracking-[0.2em] text-stone-500">OBJECTS FOR A GOOD LIFE</p><h1 className="font-serif text-4xl text-[#304d41]">All objects</h1><p className="mb-10 mt-4 text-sm text-stone-500">Make the things you love part of your everyday.</p><Catalog key={initial} products={products} initialCategory={initial} /></main>;
}
