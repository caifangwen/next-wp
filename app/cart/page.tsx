import { getProducts } from "@/lib/catalog";
import { Cart } from "@/components/store/cart";
export const metadata = { title: "Your cart · SHIWU", robots: { index: false, follow: false } };
export default async function CartPage() {
  return <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12"><p className="text-[10px] tracking-[0.2em] text-stone-500">YOUR EVERYDAY COLLECTION</p><h1 className="mb-10 mt-3 font-serif text-4xl text-[#304d41]">Your cart</h1><Cart products={await getProducts()} /></main>;
}
