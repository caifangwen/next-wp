import { stripHtml } from "@/lib/metadata";

import type { Product } from "@/lib/store-types";
type WPProduct = { id: number; slug: string; title: { rendered: string }; content: { rendered: string }; acf?: { price?: number | string; stock?: number | string; category?: string; subtitle?: string; material?: string; badge?: string; demo?: boolean }; _embedded?: { "wp:featuredmedia"?: { source_url: string }[] } };
const textEntities: Record<string, string> = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " ", hellip: "…", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", copy: "©", reg: "®", trade: "™" };
export function decodeWordPressText(value: string) {
  const text = stripHtml(value.replace(/<br\s*\/?\s*>/gi, "\n").replace(/<\/(?:p|div|h[1-6]|li)>/gi, "\n\n"));
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
    if (!code.startsWith("#")) return textEntities[code.toLowerCase()] ?? entity;
    const point = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return point > 0 && point <= 0x10ffff && !(point >= 0xd800 && point <= 0xdfff) ? String.fromCodePoint(point) : "�";
  }).trim();
}
export function normalizeProduct(post: WPProduct): Product | null {
  const price = Number(post.acf?.price), stock = Number(post.acf?.stock);
  if (!Number.isFinite(price) || price <= 0) return null;
  return { id: post.id, slug: post.slug, name: decodeWordPressText(post.title.rendered), description: decodeWordPressText(post.content.rendered), subtitle: post.acf?.subtitle || "A thoughtful object for everyday living", category: post.acf?.category || "Everyday", price, stock: Number.isFinite(stock) ? Math.max(0, Math.floor(stock)) : 0, image: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "/store/hero.jpg", badge: post.acf?.badge || "", material: post.acf?.material || "See product details", demo: Boolean(post.acf?.demo) };
}
async function fetchProducts(query: string): Promise<WPProduct[]> {
  const base = process.env.WORDPRESS_URL;
  if (!base) throw new Error("WordPress product catalog is not configured");
  const response = await fetch(`${base}/wp-json/wp/v2/products?_embed&acf_format=standard&${query}`, { next: { revalidate: 300, tags: ["wordpress", "products"] } });
  if (!response.ok) throw new Error(`Product catalog HTTP ${response.status}`);
  return response.json();
}
export async function getProducts() {
  let page = 1;
  const result: Product[] = [];
  while (page <= 100) {
    const posts = await fetchProducts(`per_page=100&page=${page}&orderby=date&order=asc`);
    result.push(...posts.map(normalizeProduct).filter((product): product is Product => product !== null));
    if (posts.length < 100) break;
    page++;
  }
  return result;
}
export async function getProduct(slug: string) {
  const posts = await fetchProducts(`slug=${encodeURIComponent(slug)}`);
  return posts[0] ? normalizeProduct(posts[0]) : null;
}
