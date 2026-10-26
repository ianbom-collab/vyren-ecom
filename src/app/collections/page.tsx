import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import CollectionView from "@/components/collections/CollectionView";

export const metadata: Metadata = {
  title: "All Collections — VYREN",
  description:
    "Explore the complete index of VYREN collections. Technical outerwear, modern tailoring, elevated jersey, leather footwear, and utilitarian accessories.",
};

export default function AllCollectionsPage() {
  const collectionList = Object.values(COLLECTIONS);

  const allMeta = {
    slug: "all",
    title: "Complete Archive",
    subtitle: "Autumn / Winter 2026",
    description:
      "The full catalog of VYREN technical outerwear, modern tailoring, luxury essentials, and footwear objects.",
    heroImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=2000&q=85",
  };

  return (
    <div className="w-full bg-obsidian min-h-screen">
      {/* Category Directory Banners */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-12 pb-8">
        <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-2">
          COLLECTIONS DIRECTORY
        </span>
        <h1 className="text-3xl sm:text-4xl font-light tracking-[0.14em] uppercase text-ivory mb-8">
          STORE CATEGORIES
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {collectionList.map((col) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="group relative h-64 sm:h-80 bg-graphite overflow-hidden block border border-bordergrey/30"
            >
              <Image
                src={col.heroImage}
                alt={col.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover opacity-50 group-hover:scale-105 group-hover:opacity-70 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-stone mb-1">
                  VYREN / {col.slug.toUpperCase()}
                </span>
                <h3 className="text-xl font-light tracking-[0.12em] uppercase text-ivory mb-1">
                  {col.title}
                </h3>
                <p className="text-xs text-warmgrey line-clamp-1 mb-4">
                  {col.subtitle}
                </p>
                <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-medium text-ivory">
                  <span>EXPLORE</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Complete Product Grid */}
      <div className="border-t border-bordergrey/40">
        <CollectionView collection={allMeta} initialProducts={PRODUCTS} />
      </div>
    </div>
  );
}
