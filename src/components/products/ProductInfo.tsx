"use client";

import { useState, useRef } from "react";
import { Heart, Minus, Plus, Check, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import SizeGuideModal from "@/components/products/SizeGuideModal";
import ProductAccordions from "@/components/products/ProductAccordions";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || "Obsidian"
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "M");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const favorited = isInWishlist(product.slug);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (containerRef.current) {
          gsap.set(containerRef.current.children, { opacity: 1, y: 0 });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (containerRef.current) {
          gsap.from(containerRef.current.children, {
            opacity: 0,
            y: 16,
            duration: 0.65,
            stagger: 0.045,
            ease: MOTION.ease.luxury,
            clearProps: "all",
          });
        }
      });
    },
    { scope: containerRef }
  );

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: selectedColor,
      size: selectedSize,
      quantity,
    });

    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <div ref={containerRef} className="flex flex-col w-full text-left">
      {/* Category / Subtitle */}
      <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-stone mb-2">
        VYREN / {product.category.toUpperCase()} // EDITION 2026
      </span>

      {/* Product Title */}
      <h1 className="text-2xl sm:text-3xl font-light tracking-[0.1em] uppercase text-ivory mb-3">
        {product.name}
      </h1>

      {/* Price */}
      <div className="flex items-center gap-4 mb-6">
        <span className="text-lg font-mono tracking-wider text-ivory">
          {formatPrice(product.price)}
        </span>
        {product.isNew && (
          <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 border border-bordergrey text-warmgrey bg-surface">
            NEW ARRIVAL
          </span>
        )}
      </div>

      <p className="text-xs sm:text-sm text-warmgrey tracking-wider leading-relaxed mb-8">
        {product.description}
      </p>

      {/* Color Selection */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] tracking-[0.18em] uppercase font-mono text-stone">
            COLOR: <span className="text-ivory font-medium">{selectedColor}</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          {product.colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedColor(c.name)}
              title={c.name}
              className={`w-8 h-8 rounded-full border-2 transition-all p-0.5 ${
                selectedColor === c.name
                  ? "border-ivory scale-110"
                  : "border-transparent hover:border-stone"
              }`}
            >
              <div
                className="w-full h-full rounded-full border border-bordergrey"
                style={{ backgroundColor: c.hex }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] tracking-[0.18em] uppercase font-mono text-stone">
            SIZE: <span className="text-ivory font-medium">{selectedSize}</span>
          </span>
          <button
            onClick={() => setSizeGuideOpen(true)}
            className="text-[10px] font-mono tracking-widest uppercase text-stone hover:text-ivory border-b border-stone/50 hover:border-ivory transition-colors"
          >
            SIZE GUIDE
          </button>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-3 text-xs font-mono uppercase tracking-widest border transition-all text-center ${
                selectedSize === size
                  ? "border-ivory bg-surface text-ivory font-bold"
                  : "border-bordergrey/50 text-warmgrey hover:text-ivory hover:border-stone"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity & Add to Cart Controls */}
      <div className="flex items-center gap-4 mb-6">
        {/* Quantity Stepper */}
        <div className="flex items-center border border-bordergrey/60 bg-surface px-3 py-3">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="text-stone hover:text-ivory transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-10 text-center font-mono text-xs text-ivory">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="text-stone hover:text-ivory transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Add to Bag Button */}
        <button
          onClick={handleAddToCart}
          className="flex-1 py-3.5 bg-ivory text-obsidian text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
        >
          {addedAnimation ? (
            <>
              <Check className="w-4 h-4 text-obsidian" />
              <span>ADDED TO BAG</span>
            </>
          ) : (
            <span>ADD TO BAG</span>
          )}
        </button>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.slug)}
          aria-label={favorited ? "Remove from wishlist" : "Add to wishlist"}
          className={`p-3.5 border transition-all ${
            favorited
              ? "border-ivory bg-surface text-ivory"
              : "border-bordergrey/60 text-stone hover:text-ivory hover:border-stone"
          }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? "fill-ivory" : ""}`} />
        </button>
      </div>

      {/* Trust & Guarantee Badges */}
      <div className="grid grid-cols-3 gap-2 py-4 border-y border-bordergrey/40 mb-8 text-center text-stone">
        <div className="flex flex-col items-center gap-1.5 p-2">
          <Truck className="w-3.5 h-3.5 text-warmgrey" />
          <span className="text-[9px] font-mono tracking-wider uppercase">
            EXPRESS DISPATCH
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5 p-2">
          <RotateCcw className="w-3.5 h-3.5 text-warmgrey" />
          <span className="text-[9px] font-mono tracking-wider uppercase">
            14-DAY RETURNS
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5 p-2">
          <ShieldCheck className="w-3.5 h-3.5 text-warmgrey" />
          <span className="text-[9px] font-mono tracking-wider uppercase">
            AUTHENTIC OBJECT
          </span>
        </div>
      </div>

      {/* Collapsible Accordions */}
      <ProductAccordions product={product} />

      {/* Size Guide Modal Dialog */}
      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  );
}
