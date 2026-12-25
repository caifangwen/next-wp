"use client";
import Image from "next/image";
import Link from "next/link";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { Product, money } from "@/lib/store-types";
import { useCart } from "./cart-store";

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart(), [added, setAdded] = useState(false);
  return <article className="group min-w-0"><div className="relative overflow-hidden rounded-xl bg-[#eae8e2]"><Link href={`/shop/${product.slug}`} aria-label={`View ${product.name}`} className="block aspect-[4/5] overflow-hidden"><Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></Link>{product.badge && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] text-[#304d41]">{product.badge}</span>}<button type="button" disabled={product.stock < 1} aria-label={`Add ${product.name} to cart`} onClick={() => { cart.add(product.id, 1, product.stock); setAdded(true); }} className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-white text-[#304d41] shadow-sm transition hover:bg-[#304d41] hover:text-white disabled:opacity-40">{added ? <Check size={18} /> : <Plus size={20} />}</button></div><div className="pt-4"><p className="mb-1.5 text-[10px] tracking-[0.14em] text-stone-500">{product.category} / THE EVERYDAY EDIT</p><div className="flex flex-wrap items-baseline justify-between gap-2"><Link href={`/shop/${product.slug}`} className="text-sm font-medium hover:underline">{product.name}</Link><span className="text-sm tabular-nums">{money(product.price)}</span></div><p className="mt-2 text-xs leading-relaxed text-stone-500">{product.stock < 1 ? "Sold out" : product.subtitle}</p></div></article>;
}
