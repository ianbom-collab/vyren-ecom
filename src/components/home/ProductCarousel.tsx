"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types";
import ProductCard from "@/components/products/ProductCard";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

interface ProductCarouselProps {
  title: string;
  subtitle?: string;
  viewAllLink?: string;
  products: Product[];
  animationVariant?: "stagger-up" | "soft-scale";
}

export default function ProductCarousel({
  title,
  subtitle,
  viewAllLink = "/collections/new-arrivals",
  products,
  animationVariant = "stagger-up",
}: ProductCarouselProps) {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([headerRef.current, ".product-carousel-item"], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: MOTION.trigger.grid,
            toggleActions: MOTION.trigger.toggleActions,
          },
        });

        if (headerRef.current) {
          tl.from(headerRef.current, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: MOTION.ease.luxury,
            clearProps: "all",
          });
        }

        if (animationVariant === "soft-scale") {
          // Footwear & Objects: Soft scale + depth unmask
          tl.from(
            ".product-carousel-item",
            {
              scale: 0.96,
              opacity: 0,
              duration: 0.6,
              stagger: 0.05,
              ease: MOTION.ease.smooth,
              clearProps: "all",
            },
            "-=0.35"
          );
        } else {
          // New Arrivals: Lateral staggered elevation
          tl.from(
            ".product-carousel-item",
            {
              y: 28,
              opacity: 0,
              duration: 0.65,
              stagger: MOTION.stagger.cards,
              ease: MOTION.ease.smooth,
              clearProps: "all",
            },
            "-=0.35"
          );
        }
      });
    },
    { scope: containerRef }
  );

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={containerRef}
      className="w-full py-14 sm:py-20 border-b border-bordergrey/40 bg-obsidian overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="flex items-end justify-between mb-8">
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
              className="p-2 bg-graphite border border-bordergrey/60 text-stone hover:text-ivory hover:border-ivory/60 transition-colors active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next products"
              className="p-2 bg-graphite border border-bordergrey/60 text-stone hover:text-ivory hover:border-ivory/60 transition-colors active:scale-95"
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
              className="product-carousel-item w-[240px] sm:w-[280px] lg:w-[300px] flex-shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
