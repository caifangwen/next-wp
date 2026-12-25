export const categories = ["All objects", "Furniture", "Lighting", "Everyday", "Green living"] as const;
export type Category = (typeof categories)[number];
export interface Product { id: number; slug: string; name: string; subtitle: string; category: string; price: number; stock: number; image: string; badge: string; description: string; material: string; demo: boolean; }
export const money = (price: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "CNY", maximumFractionDigits: 2 }).format(price);
