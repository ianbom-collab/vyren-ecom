"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

export default function EditorialGallery() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const platesRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([headerRef.current, ...platesRef.current], {
          opacity: 1,
          y: 0,
          scale: 1,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: MOTION.trigger.standard,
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

        // Plate 01: Lead anchor reveals first
        const leadPlate = platesRef.current[0];
        if (leadPlate) {
          tl.from(
            leadPlate,
            {
              scale: 0.96,
              y: 20,
              opacity: 0,
              duration: 0.75,
              ease: MOTION.ease.luxury,
              clearProps: "all",
            },
            "-=0.2"
          );
        }

        // Plates 02, 03, 04: Asymmetric staggered entrance
        const secondaryPlates = platesRef.current.slice(1);
        if (secondaryPlates.length > 0) {
          tl.from(
            secondaryPlates,
            {
              y: 35,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: MOTION.ease.luxury,
              clearProps: "all",
            },
            "-=0.5"
          );
        }
      });
    },
    { scope: containerRef }
  );

  const editorialPhotos = [
    {
      src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
      caption: "PLATE 01 // ARCHITECTURAL DRAPE",
    },
    {
      src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
      caption: "PLATE 02 // SUBTERRANEAN TONALITY",
    },
    {
      src: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80",
      caption: "PLATE 03 // FORM & UTILITY",
    },
    {
      src: "https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?auto=format&fit=crop&w=1200&q=80",
      caption: "PLATE 04 // THE NEW UNIFORM",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="w-full py-16 sm:py-24 bg-rich border-b border-bordergrey/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div
          ref={headerRef}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-2">
              DISPATCH NO. 14
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-[0.14em] uppercase text-ivory">
              ARCHITECTURAL CAMPAIGN GALLERY
            </h2>
          </div>
          <Link
            href="/editorial"
            className="text-xs tracking-[0.2em] uppercase font-medium text-warmgrey hover:text-ivory transition-colors flex items-center gap-2 border-b border-stone/60 pb-1 group"
          >
            <span>VIEW COMPLETE JOURNAL</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* 4-Plate Editorial Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {editorialPhotos.map((photo, i) => (
            <div
              key={i}
              ref={(el) => {
                platesRef.current[i] = el;
              }}
              className="group relative flex flex-col"
            >
              <div className="relative aspect-[3/4] bg-graphite overflow-hidden mb-3">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-stone group-hover:text-ivory transition-colors">
                {photo.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
