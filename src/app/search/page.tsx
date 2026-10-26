"use client";

import { useState, useMemo, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const categories = ["All", "Outerwear", "Tops", "Bottoms", "Footwear", "Accessories"];

  const filtered = useMemo(() => {
    let list = PRODUCTS;

    if (query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== "All") {
      list = list.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    return list;
  }, [query, selectedCategory]);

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
            duration: 0.5,
            stagger: 0.03,
            ease: MOTION.ease.smooth,
            clearProps: "all",
          });
        }
      });
    },
    { scope: containerRef, dependencies: [query, selectedCategory] }
  );

  return (
    <div ref={containerRef} className="w-full bg-obsidian min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Search Header */}
        <div className="max-w-3xl mx-auto mb-12 sm:mb-16 text-center">
          <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-3">
            CATALOG DISCOVERY
          </span>
          <h1 className="text-3xl sm:text-4xl font-light tracking-[0.14em] uppercase text-ivory mb-8">
            SEARCH ARCHIVE
          </h1>

          {/* Search Input Bar */}
          <div className="relative w-full">
            <SearchIcon className="w-5 h-5 text-stone absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH BY KEYWORD, MATERIAL, OR CATEGORY..."
              className="w-full bg-rich border border-bordergrey text-ivory text-xs sm:text-sm tracking-wider uppercase pl-12 pr-12 py-4 focus:outline-none focus:border-ivory transition-colors placeholder:text-stone/60 font-mono"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone hover:text-ivory"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[11px] uppercase tracking-[0.16em] px-3 py-1 border transition-colors ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                    ? "border-ivory bg-surface text-ivory"
                    : "border-bordergrey/40 text-stone hover:text-ivory hover:border-stone"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Metadata */}
        <div className="flex items-center justify-between pb-4 border-b border-bordergrey/40 mb-8">
          <span className="text-[11px] font-mono tracking-widest text-stone uppercase">
            {filtered.length} {filtered.length === 1 ? "RESULT" : "RESULTS"} FOUND
          </span>
          {query && (
            <span className="text-[11px] font-mono text-warmgrey">
              QUERY: &ldquo;{query.toUpperCase()}&rdquo;
            </span>
          )}
        </div>

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-sm font-mono tracking-widest text-stone mb-4 uppercase">
              NO OBJECTS MATCHED YOUR INQUIRY
            </p>
            <p className="text-xs text-warmgrey max-w-md mx-auto mb-8">
              Try searching for &ldquo;Overcoat&rdquo;, &ldquo;Tailoring&rdquo;, &ldquo;Runner&rdquo;, or &ldquo;Leather&rdquo;.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="text-xs uppercase tracking-[0.2em] text-ivory border-b border-ivory pb-1 hover:text-warmgrey hover:border-warmgrey transition-colors"
            >
              CLEAR SEARCH
            </button>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {filtered.map((item) => (
              <ProductCard key={item.id} product={item} aspect="3/4" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-obsidian flex items-center justify-center text-xs font-mono tracking-widest text-stone">
          INITIALIZING SEARCH ARCHIVE...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
