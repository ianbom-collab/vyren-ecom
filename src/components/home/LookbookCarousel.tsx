"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface LookbookCarouselProps {
  images: string[];
  campaignTitle: string;
}

export default function LookbookCarousel({ images, campaignTitle }: LookbookCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.7;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full bg-rich py-6 border-b border-bordergrey/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono">
            {campaignTitle} &bull; LOOKBOOK EDIT
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll lookbook left"
              className="p-1.5 bg-graphite border border-bordergrey/50 text-stone hover:text-ivory transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll lookbook right"
              className="p-1.5 bg-graphite border border-bordergrey/50 text-stone hover:text-ivory transition-colors"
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
              className="relative w-[180px] sm:w-[220px] aspect-[3/4] flex-shrink-0 snap-start bg-graphite overflow-hidden group block"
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
