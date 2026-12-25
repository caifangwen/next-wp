"use client";
import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { Product, money } from "@/lib/store-types";
import { useCart } from "./cart-store";

export function ProductPurchase({ product }: { product: Product }) {
  const cart = useCart(), [quantity, setQuantity] = useState(1), [added, setAdded] = useState(false);
  return <div><p className="mb-7 text-2xl text-[#304d41]">{money(product.price)} <span className="ml-2 text-xs text-stone-500">/ item</span></p><div className="flex items-center gap-4"><div className="flex h-12 items-center rounded-full border border-stone-300"><button aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)} className="p-3 disabled:opacity-30"><Minus size={15} /></button><span className="w-8 text-center text-sm tabular-nums">{quantity}</span><button aria-label="Increase quantity" disabled={quantity >= Math.min(99, product.stock)} onClick={() => setQuantity(quantity + 1)} className="p-3 disabled:opacity-30"><Plus size={15} /></button></div><button disabled={product.stock < 1} onClick={() => { cart.add(product.id, quantity, product.stock); setAdded(true); }} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#304d41] px-4 text-sm text-white transition hover:bg-[#20372d] disabled:opacity-40">{added ? <Check size={17} /> : <ShoppingBag size={17} />}{product.stock < 1 ? "Sold out" : added ? "Added — add another" : "Add to cart"}</button></div><p aria-live="polite" className="mt-4 min-h-6 text-sm text-[#304d41]">{added && <>Added to your cart. <Link href="/cart" className="underline underline-offset-4">View cart →</Link></>}</p><p className="mt-1 text-xs text-stone-500">{product.demo ? "Sample item · Explore the cart; payments are not available" : "In stock: " + product.stock + " · Online payments are not yet available"}</p></div>;
}
