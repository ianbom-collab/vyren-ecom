"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types";
import ProductCard from "@/components/products/ProductCard";

interface ProductCarouselProps {
  title: string;
  subtitle?: string;
  viewAllLink?: string;
  products: Product[];
}

export default function ProductCarousel({
  title,
  subtitle,
  viewAllLink = "/collections/new-arrivals",
  products,
}: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full py-14 sm:py-20 border-b border-bordergrey/40 bg-obsidian">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            {subtitle && (
              <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-1">
                {subtitle}
              </span>
            )}
            <h2 className="text-xl sm:text-2xl font-light tracking-[0.12em] uppercase text-ivory">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {viewAllLink && (
              <Link
                href={viewAllLink}
                className="text-[11px] tracking-[0.2em] uppercase text-stone hover:text-ivory transition-colors mr-2 hidden sm:inline"
              >
                VIEW ALL
              </Link>
            )}
            <button
              onClick={() => scroll("left")}
              aria-label="Previous products"
              className="p-2 bg-graphite border border-bordergrey/60 text-stone hover:text-ivory hover:border-ivory/60 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next products"
              className="p-2 bg-graphite border border-bordergrey/60 text-stone hover:text-ivory hover:border-ivory/60 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[240px] sm:w-[280px] lg:w-[300px] flex-shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
