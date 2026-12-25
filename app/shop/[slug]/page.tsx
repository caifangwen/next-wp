import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Leaf, Package } from "lucide-react";
import { getProduct, getProducts } from "@/lib/catalog";
import { ProductPurchase } from "@/components/store/product-purchase";
import { ProductCard } from "@/components/store/product-card";
import type { Metadata } from "next";
export async function generateStaticParams() { return (await getProducts()).map((product) => ({ slug: product.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return { title: product ? `${product.name} · SHIWU` : "Product not found", description: product?.description, alternates: { canonical: `/shop/${product?.slug || ""}` }, openGraph: product ? { images: [product.image] } : undefined };
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const related = (await getProducts()).filter((other) => other.id !== product.id).slice(0, 3);
  return <main className="mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:px-12"><Link href="/shop" className="mb-7 flex w-fit items-center gap-2 text-xs text-stone-500"><ArrowLeft size={15} /> Back to all objects</Link><div className="grid gap-10 md:grid-cols-2 lg:gap-20"><div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100"><Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 50vw" preload className="object-cover" /></div><div className="flex flex-col justify-center py-3"><p className="text-[10px] tracking-[0.2em] text-stone-500">{product.category} / THE EVERYDAY EDIT</p><h1 className="mt-5 font-serif text-3xl text-[#304d41] sm:text-4xl">{product.name}</h1><p className="mt-3 text-sm text-stone-500">{product.subtitle}</p><p className="my-8 whitespace-pre-line text-sm leading-8 text-stone-600">{product.description}</p><ProductPurchase product={product} /><dl className="mt-6 border-y border-stone-200 py-5 text-xs"><div className="flex gap-10"><dt className="text-stone-500">Materials & design</dt><dd>{product.material}</dd></div></dl><div className="mt-5 flex gap-7 text-xs text-stone-500"><span className="flex gap-2"><Leaf size={15} /> Natural materials</span><span className="flex gap-2"><Package size={15} /> Thoughtfully chosen</span></div></div></div><section className="mt-20"><h2 className="mb-7 font-serif text-2xl text-[#304d41]">You might also love</h2><div className="grid grid-cols-2 gap-5 md:grid-cols-3">{related.map((other) => <ProductCard key={other.id} product={other} />)}</div></section></main>;
}
