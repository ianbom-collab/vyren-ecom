"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 250;

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, itemCount } = useCart();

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

  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeCart}
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-obsidian border-l border-bordergrey/60 h-full flex flex-col z-10 animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-bordergrey/40">
          <div className="flex items-center gap-2">
            <span className="text-xs tracking-[0.25em] uppercase text-ivory font-medium">
              SHOPPING BAG
            </span>
            <span className="text-xs font-mono text-stone">({itemCount})</span>
          </div>

          <button
            onClick={closeCart}
            aria-label="Close Shopping Bag"
            className="p-1 text-stone hover:text-ivory transition-colors"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="bg-rich px-6 py-3 border-b border-bordergrey/30">
          <p className="text-[10px] tracking-[0.16em] uppercase text-warmgrey mb-2">
            {remainingForFreeShipping === 0
              ? "YOU QUALIFY FOR COMPLIMENTARY EXPRESS SHIPPING"
              : `ADD ${formatPrice(remainingForFreeShipping)} FOR COMPLIMENTARY EXPRESS SHIPPING`}
          </p>
          <div className="w-full h-1 bg-graphite overflow-hidden">
            <div
              className="h-full bg-ivory transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-bordergrey/20">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="text-xs tracking-[0.2em] uppercase text-stone mb-4 font-mono">
                YOUR BAG IS CURRENTLY EMPTY
              </p>
              <Link
                href="/collections/new-arrivals"
                onClick={closeCart}
                className="px-6 py-2.5 bg-graphite border border-bordergrey text-[11px] tracking-[0.2em] uppercase text-ivory hover:bg-charcoal transition-colors"
              >
                DISCOVER NEW ARRIVALS
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="py-4 flex gap-4">
                <div className="relative w-20 h-24 bg-graphite flex-shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="text-xs tracking-wider uppercase text-ivory hover:text-warmgrey transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-stone hover:text-ivory transition-colors p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3 mt-1 text-[11px] font-mono text-stone">
                      <span>SIZE: {item.size}</span>
                      <span>&bull;</span>
                      <span>{item.color}</span>
                    </div>

                    <p className="text-xs font-mono text-warmgrey mt-1">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  {/* Quantity selector */}
                  <div className="flex items-center gap-3 border border-bordergrey/50 bg-graphite w-max px-2 py-0.5 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label="Decrease quantity"
                      className="text-stone hover:text-ivory p-0.5"
                    >
                      <Minus className="w-3 h-3 stroke-[1.5]" />
                    </button>
                    <span className="text-xs font-mono text-ivory px-1 min-w-[16px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label="Increase quantity"
                      className="text-stone hover:text-ivory p-0.5"
                    >
                      <Plus className="w-3 h-3 stroke-[1.5]" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer with Subtotal & Checkout */}
        {items.length > 0 && (
          <div className="p-6 border-t border-bordergrey/40 bg-rich space-y-4">
            <div className="flex items-center justify-between text-xs tracking-[0.15em] uppercase">
              <span className="text-stone">SUBTOTAL</span>
              <span className="text-ivory font-mono text-sm">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[10px] text-stone tracking-wider uppercase">
              Taxes and duties calculated during final fulfillment.
            </p>

            <Link
              href="/cart"
              onClick={closeCart}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-ivory text-obsidian text-xs tracking-[0.2em] font-medium uppercase hover:bg-ivory/90 transition-colors"
            >
              <span>CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
