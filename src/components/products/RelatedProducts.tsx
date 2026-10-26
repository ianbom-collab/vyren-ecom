"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types";
import ProductCard from "@/components/products/ProductCard";

interface RelatedProductsProps {
  products: Product[];
  title?: string;
}

export default function RelatedProducts({
  products,
  title = "COMPLETE THE SILHOUETTE",
}: RelatedProductsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  if (!products || products.length === 0) return null;

  return (
    <section className="w-full py-16 sm:py-24 border-t border-bordergrey/40 bg-obsidian">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-1">
              CURATED ENSEMBLE
            </span>
            <h2 className="text-xl sm:text-2xl font-light tracking-[0.14em] uppercase text-ivory">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 border border-bordergrey/60 text-stone hover:text-ivory hover:border-ivory transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 border border-bordergrey/60 text-stone hover:text-ivory hover:border-ivory transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Reel */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4"
        >
          {products.map((item) => (
            <div
              key={item.id}
              className="w-[240px] sm:w-[280px] lg:w-[320px] flex-shrink-0 snap-start"
            >
              <ProductCard product={item} aspect="3/4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
