"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
  aspect?: "3/4" | "1/1";
}

export default function ProductCard({ product, aspect = "3/4" }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const favorited = isInWishlist(product.slug);

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const aspectClass = aspect === "1/1" ? "aspect-square" : "aspect-[3/4]";

  return (
    <div className="group relative flex flex-col w-full text-left">
      {/* Product Image Stage */}
      <Link
        href={`/products/${product.slug}`}
        className={`relative ${aspectClass} w-full bg-graphite overflow-hidden block`}
      >
        {/* Primary Image */}
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-opacity duration-500 group-hover:opacity-0"
        />

        {/* Secondary Hover Image (Pure CSS swap) */}
        <Image
          src={secondaryImage}
          alt={`${product.name} detail view`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-obsidian/90 text-ivory text-[9px] font-mono tracking-widest uppercase px-2 py-0.5 border border-bordergrey/40">
              NEW
            </span>
          )}
          {product.soldOut && (
            <span className="bg-charcoal text-stone text-[9px] font-mono tracking-widest uppercase px-2 py-0.5">
              SOLD OUT
            </span>
          )}
        </div>
      </Link>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product.slug);
        }}
        aria-label={favorited ? "Remove from wishlist" : "Add to wishlist"}
        className="absolute top-2.5 right-2.5 z-10 p-1.5 bg-obsidian/70 backdrop-blur-sm hover:bg-obsidian text-stone hover:text-ivory transition-colors"
      >
        <Heart
          className={`w-3.5 h-3.5 stroke-[1.5] ${favorited ? "fill-ivory text-ivory" : ""}`}
        />
      </button>

      {/* Product Metadata */}
      <div className="pt-3 pb-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="text-xs tracking-wider uppercase text-ivory/90 hover:text-ivory line-clamp-1 transition-colors"
          >
            {product.name}
          </Link>
          <span className="text-xs font-mono text-warmgrey flex-shrink-0">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Color info */}
        <div className="flex items-center gap-2 mt-1">
          <p className="text-[11px] text-stone tracking-wide line-clamp-1">
            {product.colors[0]?.name}
          </p>
          {product.colors.length > 1 && (
            <span className="text-[10px] text-stone font-mono">
              +{product.colors.length - 1}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
