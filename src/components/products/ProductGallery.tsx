"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  // Fallback if image list is single
  const displayImages = images.length > 0 ? images : ["https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80"];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (galleryRef.current) {
          gsap.set(galleryRef.current.children, { opacity: 1, scale: 1, y: 0 });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (galleryRef.current) {
          gsap.from(galleryRef.current.children, {
            opacity: 0,
            scale: 0.98,
            y: 16,
            duration: 0.7,
            stagger: 0.08,
            ease: MOTION.ease.smooth,
            clearProps: "all",
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full">
      {/* Mobile Horizontal Snap Reel */}
      <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory no-scrollbar w-full aspect-[3/4] bg-graphite relative">
        {displayImages.map((src, idx) => (
          <div
            key={idx}
            className="w-full h-full flex-shrink-0 snap-center relative cursor-pointer"
            onClick={() => setZoomIndex(idx)}
          >
            <Image
              src={src}
              alt={`${productName} view ${idx + 1}`}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
        {/* Mobile Dot Indicator */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10 pointer-events-none">
          {displayImages.map((_, idx) => (
            <div key={idx} className="w-1.5 h-1.5 rounded-full bg-ivory/60 shadow" />
          ))}
        </div>
      </div>

      {/* Desktop Vertical Stacked Image Gallery */}
      <div ref={galleryRef} className="hidden md:flex flex-col gap-4 w-full">
        {displayImages.map((src, idx) => (
          <div
            key={idx}
            className="group relative aspect-[3/4] w-full bg-graphite overflow-hidden cursor-zoom-in"
            onClick={() => setZoomIndex(idx)}
          >
            <Image
              src={src}
              alt={`${productName} view ${idx + 1}`}
              fill
              priority={idx < 2}
              sizes="(max-width: 1024px) 50vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute top-4 right-4 bg-obsidian/60 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4 text-ivory" />
            </div>
            <div className="absolute bottom-4 left-4 text-[9px] font-mono tracking-widest text-warmgrey bg-obsidian/60 px-2 py-0.5 backdrop-blur-sm uppercase">
              VIEW 0{idx + 1}
            </div>
          </div>
        ))}
      </div>

      {/* Zoom / Lightbox Fullscreen Dialog */}
      {zoomIndex !== null && (
        <div className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-lg flex items-center justify-center p-4">
          <button
            onClick={() => setZoomIndex(null)}
            className="absolute top-6 right-6 p-2 text-stone hover:text-ivory transition-colors z-50"
            aria-label="Close zoom preview"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          {displayImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomIndex((zoomIndex - 1 + displayImages.length) % displayImages.length);
                }}
                className="absolute left-6 p-3 bg-surface/80 rounded-full text-ivory hover:bg-surface transition-colors z-50"
                aria-label="Previous view"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomIndex((zoomIndex + 1) % displayImages.length);
                }}
                className="absolute right-6 p-3 bg-surface/80 rounded-full text-ivory hover:bg-surface transition-colors z-50"
                aria-label="Next view"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Zoomed Stage */}
          <div className="relative w-full max-w-4xl h-[85vh]">
            <Image
              src={displayImages[zoomIndex]}
              alt={`${productName} zoomed view`}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono tracking-widest text-stone">
            {zoomIndex + 1} / {displayImages.length}
          </div>
        </div>
      )}
    </div>
  );
}
