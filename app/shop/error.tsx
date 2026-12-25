"use client";
export default function ShopError({ reset }: { reset: () => void }) {
  return <main className="mx-auto max-w-xl px-6 py-24 text-center"><h1 className="font-serif text-2xl text-[#304d41]">Good things take a moment</h1><p className="my-5 text-sm text-stone-500">We could not load the collection. Please try again in a moment.</p><button onClick={reset} className="rounded-full bg-[#304d41] px-6 py-3 text-sm text-white">Try again</button></main>;
}
