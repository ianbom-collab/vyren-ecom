"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/utils";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.materials.some((m) => m.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [query]);

  if (!isOpen) return null;

  const quickTerms = ["Bomber", "Trousers", "Tee", "Cashmere", "Runner", "Leather", "Overcoat"];

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-obsidian/98 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Top Search Input Bar */}
      <div className="w-full border-b border-bordergrey/60 px-6 sm:px-12 py-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 flex items-center gap-3">
            <Search className="w-5 h-5 text-stone stroke-[1.5]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH BY KEYWORD, MATERIAL, OR STYLE..."
              className="w-full bg-transparent text-ivory placeholder-stone text-sm sm:text-base tracking-[0.15em] uppercase focus:outline-none font-mono"
            />
          </div>

          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-stone hover:text-ivory transition-colors"
          >
            <X className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>

        {/* Quick Tag Pills */}
        <div className="max-w-4xl mx-auto flex flex-wrap items-center gap-2 mt-4 text-[10px] tracking-[0.18em] uppercase text-stone">
          <span>SUGGESTIONS:</span>
          {quickTerms.map((term) => (
            <button
              key={term}
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 bg-graphite border border-bordergrey/50 hover:border-ivory/60 hover:text-ivory transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Results View */}
      <div className="flex-1 overflow-y-auto px-6 sm:px-12 py-8 max-w-5xl mx-auto w-full">
        {query.trim() === "" ? (
          <div className="text-center py-16">
            <p className="text-xs tracking-[0.2em] uppercase text-stone font-mono">
              ENTER A QUERY TO SEARCH THE VYREN CATALOG
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sm tracking-[0.2em] uppercase text-stone font-mono">
              NO PRODUCTS FOUND FOR &ldquo;{query}&rdquo;
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {results.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="group flex flex-col"
              >
                <div className="relative aspect-[3/4] bg-graphite overflow-hidden mb-3">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h4 className="text-xs tracking-wider uppercase text-ivory/90 group-hover:text-ivory line-clamp-1">
                  {product.name}
                </h4>
                <p className="text-[11px] font-mono text-warmgrey mt-0.5">
                  {formatPrice(product.price)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
