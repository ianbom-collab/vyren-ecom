export type Category = "outerwear" | "tops" | "bottoms" | "footwear" | "accessories" | "tailoring";
export type Gender = "men" | "women" | "kids" | "unisex";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  price: number;
  category: Category;
  gender: Gender;
  collection: string;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  description: string;
  details: string[];
  fit: string[];
  materials: string[];
  isNew?: boolean;
  featured?: boolean;
  soldOut?: boolean;
}

export interface CartItem {
  id: string; // `${productId}-${color}-${size}`
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}

export interface CollectionMeta {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
}

export interface Campaign {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  heroImage: string;
  lookbookImages: string[];
}
