"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ArrowRight, ShieldCheck, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { useState, useRef } from "react";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, itemCount } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const itemsContainerRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (itemsContainerRef.current) {
          gsap.set(itemsContainerRef.current.children, { opacity: 1, y: 0 });
        }
        if (summaryRef.current) {
          gsap.set(summaryRef.current, { opacity: 1, y: 0 });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (itemsContainerRef.current) {
          gsap.from(itemsContainerRef.current.children, {
            y: 15,
            opacity: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: MOTION.ease.smooth,
            clearProps: "all",
          });
        }

        if (summaryRef.current) {
          gsap.from(summaryRef.current, {
            y: 15,
            opacity: 0,
            duration: 0.65,
            ease: MOTION.ease.luxury,
            clearProps: "all",
          });
        }
      });
    },
    { scope: containerRef, dependencies: [items.length] }
  );

  const freeShippingThreshold = 300;
  const progressToFreeShipping = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toLowerCase() === "vyren10" || promoCode.trim().length > 3) {
      setPromoApplied(true);
    }
  };

  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = Math.max(0, subtotal - discount);

  return (
    <div ref={containerRef} className="w-full bg-obsidian min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between pb-6 border-b border-bordergrey/40 mb-10 gap-4">
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-2">
              SHOPPING BAG
            </span>
            <h1 className="text-3xl sm:text-4xl font-light tracking-[0.14em] uppercase text-ivory">
              YOUR SELECTIONS ({itemCount})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.18em] text-stone hover:text-ivory transition-colors"
            >
              CLEAR ENTIRE BAG
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-sm font-mono tracking-widest text-stone uppercase mb-4">
              YOUR SHOPPING BAG IS CURRENTLY EMPTY
            </p>
            <p className="text-xs text-warmgrey max-w-sm mx-auto mb-8">
              Explore the latest Autumn / Winter 2026 technical outerwear and contemporary tailoring.
            </p>
            <Link
              href="/collections/new-arrivals"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-ivory text-obsidian text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition-all"
            >
              <span>EXPLORE NEW ARRIVALS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Bag Items List (8 cols) */}
            <div ref={itemsContainerRef} className="lg:col-span-8 space-y-6">
              {/* Free Shipping Progress Notification */}
              <div className="p-4 bg-rich border border-bordergrey/40">
                <div className="flex items-center justify-between text-xs tracking-wider mb-2">
                  <span className="text-ivory font-medium uppercase text-[11px]">
                    {subtotal >= freeShippingThreshold
                      ? "YOU HAVE UNLOCKED COMPLIMENTARY EXPRESS DISPATCH"
                      : `ADD ${formatPrice(freeShippingThreshold - subtotal)} MORE FOR COMPLIMENTARY SHIPPING`}
                  </span>
                  <span className="text-[10px] font-mono text-stone">
                    {progressToFreeShipping}%
                  </span>
                </div>
                <div className="w-full h-1 bg-graphite overflow-hidden">
                  <div
                    className="h-full bg-ivory transition-all duration-500"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>

              {/* Items Table */}
              <div className="divide-y divide-bordergrey/40 border-y border-bordergrey/40">
                {items.map((item) => (
                  <div key={item.id} className="py-6 flex gap-4 sm:gap-6 items-start">
                    {/* Thumbnail */}
                    <div className="relative w-24 sm:w-28 aspect-[3/4] bg-graphite flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium tracking-wide uppercase text-ivory mb-1">
                        {item.name}
                      </h3>
                      <p className="text-xs font-mono text-stone mb-2">
                        {formatPrice(item.price)}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-warmgrey mb-4">
                        <span>COLOR: {item.color}</span>
                        <span>•</span>
                        <span>SIZE: {item.size}</span>
                      </div>

                      {/* Quantity and Remove */}
                      <div className="flex items-center gap-6">
                        <div className="flex items-center border border-bordergrey/60 bg-rich px-2.5 py-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-stone hover:text-ivory"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-mono text-ivory">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-stone hover:text-ivory"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-stone hover:text-red-400 p-1 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Total for line item */}
                    <div className="text-right font-mono text-sm text-ivory">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Order Summary Card (4 cols) */}
            <div className="lg:col-span-4">
              <div ref={summaryRef} className="bg-rich border border-bordergrey p-6 sm:p-8 sticky top-28">
                <h3 className="text-xs uppercase tracking-[0.2em] font-mono text-stone pb-4 border-b border-bordergrey/40 mb-6">
                  ORDER SUMMARY
                </h3>

                {/* Subtotal */}
                <div className="space-y-3 text-xs tracking-wider text-warmgrey mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-ivory">{formatPrice(subtotal)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-green-400">
                      <span>Promotional Discount (10%)</span>
                      <span className="font-mono">-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span className="font-mono text-ivory">
                      {subtotal >= freeShippingThreshold ? "COMPLIMENTARY" : "$25.00"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Taxes</span>
                    <span className="font-mono text-stone">Calculated at checkout</span>
                  </div>
                </div>

                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="PROMO CODE"
                      className="flex-1 bg-surface border border-bordergrey text-xs font-mono uppercase px-3 py-2 text-ivory focus:outline-none focus:border-ivory placeholder:text-stone/60"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 border border-bordergrey text-xs uppercase tracking-wider text-ivory hover:bg-surface transition-colors"
                    >
                      APPLY
                    </button>
                  </div>
                  {promoApplied && (
                    <span className="text-[10px] text-green-400 font-mono flex items-center gap-1 mt-2">
                      <Check className="w-3 h-3" /> CODE APPLIED SUCCESSFULLY
                    </span>
                  )}
                </form>

                {/* Total */}
                <div className="flex justify-between items-baseline pt-4 border-t border-bordergrey/40 mb-8">
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-ivory">
                    ESTIMATED TOTAL
                  </span>
                  <span className="text-xl font-mono text-ivory">
                    {formatPrice(total)}
                  </span>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={() => setCheckoutNotice(true)}
                  className="w-full py-4 bg-ivory text-obsidian text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition-all flex items-center justify-center gap-2 mb-4"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {checkoutNotice && (
                  <div className="p-3 bg-surface border border-bordergrey text-center mb-4">
                    <p className="text-[11px] font-mono text-warmgrey">
                      MOCK CHECKOUT: State persisted to localStorage. No payment required.
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-stone">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>256-BIT ENCRYPTED LUXURY CHECKOUT</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
