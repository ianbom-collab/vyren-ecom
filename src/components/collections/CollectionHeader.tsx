"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { CollectionMeta } from "@/types";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

interface CollectionHeaderProps {
  collection: CollectionMeta;
  itemCount: number;
}

export default function CollectionHeader({ collection, itemCount }: CollectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([imageRef.current, textRef.current?.children || []], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (imageRef.current) {
          gsap.from(imageRef.current, {
            scale: 1.05,
            duration: 1.2,
            ease: MOTION.ease.smooth,
            clearProps: "scale",
          });
        }

        if (textRef.current) {
          gsap.from(textRef.current.children, {
            y: 20,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: MOTION.ease.luxury,
            clearProps: "all",
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative w-full bg-rich border-b border-bordergrey/40 overflow-hidden">
      {/* Background Banner with Dark Luxury Overlay */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden">
        <div ref={imageRef} className="absolute inset-0 w-full h-full">
          <Image
            src={collection.heroImage}
            alt={collection.title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35 filter brightness-75 contrast-125"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />

        {/* Content Container */}
        <div
          ref={textRef}
          className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-6 sm:px-12 pb-10"
        >
          <span className="text-[10px] tracking-[0.28em] uppercase text-stone font-mono mb-2">
            COLLECTION / {itemCount} PIECES
          </span>
          <h1 className="text-3xl sm:text-5xl font-light tracking-[0.14em] uppercase text-ivory mb-3">
            {collection.title}
          </h1>
          <p className="text-xs sm:text-sm text-warmgrey max-w-2xl tracking-wider leading-relaxed">
            {collection.description}
          </p>
        </div>
      </div>
    </div>
  );
}
