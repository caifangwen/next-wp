"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="mx-auto max-w-xl px-6 py-24 text-center"><h1 className="font-serif text-2xl text-[#304d41]">This page needs a moment</h1><p className="my-5 text-sm text-stone-500">Please try again shortly. Your cart is still saved in this browser.</p><button onClick={reset} className="rounded-full bg-[#304d41] px-6 py-3 text-sm text-white">Try again</button></main>;
}
