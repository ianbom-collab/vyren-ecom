"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

interface LookbookCarouselProps {
  images: string[];
  campaignTitle: string;
}

export default function LookbookCarousel({ images, campaignTitle }: LookbookCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".lookbook-header", ".lookbook-card"], {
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

        tl.from(".lookbook-header", {
          opacity: 0,
          y: 12,
          duration: 0.5,
          ease: MOTION.ease.luxury,
          clearProps: "all",
        });

        tl.from(
          ".lookbook-card",
          {
            scale: 0.94,
            opacity: 0,
            duration: 0.55,
            stagger: 0.04,
            ease: MOTION.ease.smooth,
            clearProps: "all",
          },
          "-=0.25"
        );
      });
    },
    { scope: containerRef }
  );

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.7;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div ref={containerRef} className="w-full bg-rich py-6 border-b border-bordergrey/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="lookbook-header flex items-center justify-between mb-4">
          <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono">
            {campaignTitle} &bull; LOOKBOOK EDIT
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll lookbook left"
              className="p-1.5 bg-graphite border border-bordergrey/50 text-stone hover:text-ivory transition-colors active:scale-95"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll lookbook right"
              className="p-1.5 bg-graphite border border-bordergrey/50 text-stone hover:text-ivory transition-colors active:scale-95"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scroll Track */}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((img, idx) => (
            <Link
              key={idx}
              href="/editorial"
              className="lookbook-card relative w-[180px] sm:w-[220px] aspect-[3/4] flex-shrink-0 snap-start bg-graphite overflow-hidden group block"
            >
              <Image
                src={img}
                alt={`${campaignTitle} Look ${idx + 1}`}
                fill
                sizes="220px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                <span className="text-[9px] font-mono tracking-widest text-ivory uppercase">
                  LOOK {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
