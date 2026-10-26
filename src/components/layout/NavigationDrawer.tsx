"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ChevronRight } from "lucide-react";

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NavigationDrawer({ isOpen, onClose }: NavigationDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const categories = [
    { label: "New Arrivals", href: "/collections/new-arrivals", tag: "AW26" },
    { label: "Men's Collection", href: "/collections/men" },
    { label: "Women's Collection", href: "/collections/women" },
    { label: "VYREN Junior (Kids)", href: "/collections/kids" },
    { label: "Footwear", href: "/collections/footwear" },
    { label: "Accessories & Leather", href: "/collections/accessories" },
    { label: "Campaign Editorial", href: "/editorial" },
    { label: "About VYREN", href: "/about" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-obsidian border-r border-bordergrey/60 h-full flex flex-col z-10 animate-in slide-in-from-left duration-300">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-bordergrey/40">
          <span className="text-xs tracking-[0.25em] uppercase text-stone font-medium">
            DIRECTORY
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-1 text-stone hover:text-ivory transition-colors"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Categories List */}
        <div className="flex-1 overflow-y-auto px-6 py-6 divide-y divide-bordergrey/30">
          <div className="space-y-4 pb-6">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                onClick={onClose}
                className="group flex items-center justify-between text-sm tracking-[0.18em] uppercase text-ivory/90 hover:text-ivory py-2 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span>{cat.label}</span>
                  {cat.tag && (
                    <span className="text-[9px] bg-charcoal text-warmgrey px-1.5 py-0.5 tracking-widest font-mono">
                      {cat.tag}
                    </span>
                  )}
                </div>
                <ChevronRight className="w-4 h-4 text-stone group-hover:text-ivory transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>

          <div className="pt-6 space-y-3 text-xs tracking-[0.16em] uppercase text-stone">
            <Link
              href="/cart"
              onClick={onClose}
              className="block hover:text-ivory py-1 transition-colors"
            >
              Shopping Bag
            </Link>
            <Link
              href="/wishlist"
              onClick={onClose}
              className="block hover:text-ivory py-1 transition-colors"
            >
              Saved Items
            </Link>
            <Link
              href="/search"
              onClick={onClose}
              className="block hover:text-ivory py-1 transition-colors"
            >
              Search Catalog
            </Link>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-6 border-t border-bordergrey/40 bg-rich flex items-center justify-between text-[11px] tracking-[0.15em] text-stone uppercase">
          <span>REGION: GLOBAL (USD)</span>
          <span>&copy; 2026 VYREN</span>
        </div>
      </div>
    </div>
  );
}
