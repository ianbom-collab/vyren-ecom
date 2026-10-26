"use client";

import { useState } from "react";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";

export interface FilterState {
  category: string;
  color: string;
  size: string;
  sortBy: "featured" | "newest" | "price-asc" | "price-desc";
}

interface CollectionFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  availableCategories: string[];
  totalResults: number;
}

const COLOR_OPTIONS = [
  "All",
  "Obsidian",
  "Charcoal",
  "Raw Ivory",
  "Stone Grey",
  "Deep Olive",
  "Washed Slate",
  "Espresso",
];

const SIZE_OPTIONS = ["All", "XS", "S", "M", "L", "XL", "40", "41", "42", "43", "44", "ONE SIZE"];

export default function CollectionFilters({
  filters,
  onChange,
  availableCategories,
  totalResults,
}: CollectionFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeFiltersCount =
    (filters.category !== "All" ? 1 : 0) +
    (filters.color !== "All" ? 1 : 0) +
    (filters.size !== "All" ? 1 : 0);

  const handleReset = () => {
    onChange({
      category: "All",
      color: "All",
      size: "All",
      sortBy: "featured",
    });
  };

  return (
    <div className="w-full bg-obsidian/95 backdrop-blur-md sticky top-[57px] z-20 border-b border-bordergrey/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Filter triggers & Active count */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-medium text-ivory hover:text-warmgrey transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>FILTERS</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-ivory text-obsidian text-[9px] font-mono font-bold flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Quick Category Chips for Desktop */}
          <div className="hidden md:flex items-center gap-2 overflow-x-auto no-scrollbar">
            {["All", ...availableCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => onChange({ ...filters, category: cat })}
                className={`text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 rounded transition-colors whitespace-nowrap ${
                  filters.category.toLowerCase() === cat.toLowerCase()
                    ? "bg-surface text-ivory font-medium border border-bordergrey"
                    : "text-stone hover:text-ivory"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Results count & Sort Dropdown */}
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="text-[11px] font-mono tracking-wider text-stone hidden sm:inline-block">
            {totalResults} {totalResults === 1 ? "PRODUCT" : "PRODUCTS"}
          </span>

          <div className="relative flex items-center">
            <span className="text-[10px] tracking-[0.16em] uppercase text-stone mr-2 hidden sm:inline-block">
              SORT:
            </span>
            <select
              value={filters.sortBy}
              onChange={(e) =>
                onChange({ ...filters, sortBy: e.target.value as FilterState["sortBy"] })
              }
              aria-label="Sort products by"
              className="bg-transparent text-xs tracking-[0.14em] uppercase font-medium text-ivory border-none cursor-pointer focus:outline-none focus:ring-0 pr-6 text-right appearance-none"
            >
              <option value="featured" className="bg-graphite text-ivory">Featured</option>
              <option value="newest" className="bg-graphite text-ivory">Newest</option>
              <option value="price-asc" className="bg-graphite text-ivory">Price: Low to High</option>
              <option value="price-desc" className="bg-graphite text-ivory">Price: High to Low</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-stone pointer-events-none absolute right-0" />
          </div>
        </div>
      </div>

      {/* Expandable Filter Drawer / Panel */}
      {mobileOpen && (
        <div className="border-t border-bordergrey/40 bg-rich px-6 sm:px-12 py-6 animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Category Filter */}
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-stone block mb-3">
                CATEGORY
              </span>
              <div className="flex flex-wrap gap-2">
                {["All", ...availableCategories].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => onChange({ ...filters, category: cat })}
                    className={`text-xs uppercase tracking-wider px-3 py-1.5 border transition-all ${
                      filters.category.toLowerCase() === cat.toLowerCase()
                        ? "border-ivory bg-surface text-ivory"
                        : "border-bordergrey/40 text-stone hover:text-ivory hover:border-stone"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-stone block mb-3">
                COLOR PALETTE
              </span>
              <div className="flex flex-wrap gap-2">
                {COLOR_OPTIONS.map((col) => (
                  <button
                    key={col}
                    onClick={() => onChange({ ...filters, color: col })}
                    className={`text-xs uppercase tracking-wider px-3 py-1.5 border transition-all ${
                      filters.color.toLowerCase() === col.toLowerCase()
                        ? "border-ivory bg-surface text-ivory"
                        : "border-bordergrey/40 text-stone hover:text-ivory hover:border-stone"
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-stone block mb-3">
                SIZE
              </span>
              <div className="flex flex-wrap gap-2">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    onClick={() => onChange({ ...filters, size })}
                    className={`text-xs uppercase tracking-wider px-3 py-1.5 border min-w-[38px] text-center transition-all ${
                      filters.size === size
                        ? "border-ivory bg-surface text-ivory"
                        : "border-bordergrey/40 text-stone hover:text-ivory hover:border-stone"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filter Clear Bar */}
          {activeFiltersCount > 0 && (
            <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-bordergrey/30 flex items-center justify-between">
              <span className="text-[11px] text-stone tracking-wider">
                {activeFiltersCount} filters currently applied
              </span>
              <button
                onClick={handleReset}
                className="text-xs uppercase tracking-[0.16em] text-ivory hover:text-warmgrey flex items-center gap-1.5"
              >
                <X className="w-3.5 h-3.5" />
                <span>CLEAR ALL FILTERS</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
