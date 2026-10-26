"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

export default function WishlistPage() {
  const { wishlistSlugs, clearWishlist } = useWishlist();
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const savedProducts = PRODUCTS.filter((p) => wishlistSlugs.includes(p.slug));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (gridRef.current) {
          gsap.set(gridRef.current.children, { opacity: 1, y: 0 });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (gridRef.current && gridRef.current.children.length > 0) {
          gsap.from(gridRef.current.children, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.04,
            ease: MOTION.ease.smooth,
            clearProps: "all",
          });
        }
      });
    },
    { scope: containerRef, dependencies: [savedProducts.length] }
  );

  return (
    <div ref={containerRef} className="w-full bg-obsidian min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between pb-6 border-b border-bordergrey/40 mb-10 gap-4">
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-2">
              SAVED OBJECTS
            </span>
            <h1 className="text-3xl sm:text-4xl font-light tracking-[0.14em] uppercase text-ivory">
              YOUR WISHLIST ({savedProducts.length})
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-xs uppercase tracking-[0.18em] text-stone hover:text-ivory transition-colors"
            >
              CLEAR ALL SAVED ITEMS
            </button>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center">
            <div className="w-12 h-12 rounded-full border border-bordergrey/60 flex items-center justify-center mx-auto mb-4 text-stone">
              <Heart className="w-5 h-5" />
            </div>
            <p className="text-sm font-mono tracking-widest text-stone uppercase mb-4">
              NO OBJECTS SAVED TO YOUR WISHLIST
            </p>
            <p className="text-xs text-warmgrey max-w-sm mx-auto mb-8">
              Explore the catalog and click the heart icon on any piece to save it to your personal curation.
            </p>
            <Link
              href="/collections/new-arrivals"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-ivory text-obsidian text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition-all"
            >
              <span>DISCOVER NEW RELEASES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} aspect="3/4" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
