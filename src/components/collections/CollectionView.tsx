"use client";

import { useState, useMemo, useRef } from "react";
import { Product, CollectionMeta } from "@/types";
import CollectionHeader from "@/components/collections/CollectionHeader";
import CollectionFilters, { FilterState } from "@/components/collections/CollectionFilters";
import ProductCard from "@/components/products/ProductCard";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

interface CollectionViewProps {
  collection: CollectionMeta;
  initialProducts: Product[];
}

export default function CollectionView({ collection, initialProducts }: CollectionViewProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: "All",
    color: "All",
    size: "All",
    sortBy: "featured",
  });

  const gridContainerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Extract distinct categories available within this collection
  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    initialProducts.forEach((p) => {
      if (p.category) {
        cats.add(p.category.charAt(0).toUpperCase() + p.category.slice(1));
      }
    });
    return Array.from(cats);
  }, [initialProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Filter by category
    if (filters.category !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Filter by color
    if (filters.color !== "All") {
      result = result.filter((p) =>
        p.colors.some((c) => c.name.toLowerCase().includes(filters.color.toLowerCase()))
      );
    }

    // Filter by size
    if (filters.size !== "All") {
      result = result.filter((p) => p.sizes.includes(filters.size));
    }

    // Sort
    if (filters.sortBy === "newest") {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (filters.sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else {
      // "featured" default
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [initialProducts, filters]);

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
            stagger: 0.035,
            ease: MOTION.ease.smooth,
            clearProps: "all",
          });
        }
      });
    },
    { scope: gridContainerRef, dependencies: [filters] }
  );

  return (
    <div className="w-full bg-obsidian min-h-screen">
      {/* 1. Collection Hero Header */}
      <CollectionHeader collection={collection} itemCount={initialProducts.length} />

      {/* 2. Sticky Faceted Filter & Sort Controls */}
      <CollectionFilters
        filters={filters}
        onChange={setFilters}
        availableCategories={availableCategories}
        totalResults={filteredProducts.length}
      />

      {/* 3. Product Grid */}
      <div ref={gridContainerRef} className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
        {filteredProducts.length === 0 ? (
          <div className="w-full py-24 text-center">
            <p className="text-sm uppercase tracking-widest text-stone mb-4 font-mono">
              NO OBJECTS FOUND MATCHING SPECIFIED CRITERIA
            </p>
            <button
              onClick={() =>
                setFilters({ category: "All", color: "All", size: "All", sortBy: "featured" })
              }
              className="text-xs uppercase tracking-[0.2em] text-ivory border-b border-ivory pb-1 hover:text-warmgrey hover:border-warmgrey transition-colors"
            >
              RESET ALL FILTERS
            </button>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} aspect="3/4" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
