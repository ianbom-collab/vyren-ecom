"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Campaign } from "@/types";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

interface EditorialHeroProps {
  campaign: Campaign;
}

export default function EditorialHero({ campaign }: EditorialHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([imageRef.current, contentRef.current], {
          opacity: 1,
          scale: 1,
          y: 0,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Immediate entrance timeline on initial mount
        const tl = gsap.timeline({ defaults: { ease: MOTION.ease.luxury } });

        if (imageRef.current) {
          tl.from(imageRef.current, {
            scale: 1.08,
            duration: 1.3,
            ease: MOTION.ease.smooth,
          }, 0);
        }

        if (contentRef.current) {
          const items = contentRef.current.children;
          tl.from(
            items,
            {
              y: 28,
              opacity: 0,
              duration: 0.85,
              stagger: 0.1,
              clearProps: "all",
            },
            0.15
          );
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative w-full h-screen min-h-[640px] max-h-[1080px] bg-obsidian overflow-hidden flex items-end"
    >
      {/* Background Campaign Media - Cinematic Video */}
      <div ref={imageRef} className="absolute inset-0 z-0 will-change-transform overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={campaign.heroImage}
          className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Subtle Luxury Gradient Overlay for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/25 pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pb-16 sm:pb-20">
        <div ref={contentRef} className="max-w-2xl">
          <span className="inline-block text-[11px] sm:text-xs tracking-[0.25em] uppercase text-warmgrey mb-3 font-mono">
            {campaign.subtitle}
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-[0.08em] uppercase text-ivory mb-4 leading-tight">
            {campaign.title}
          </h1>
          <p className="text-xs sm:text-sm text-ivory/80 tracking-wide leading-relaxed mb-8 max-w-lg">
            {campaign.description}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={campaign.ctaLink}
              className="px-8 py-3.5 bg-ivory text-obsidian text-xs tracking-[0.2em] font-medium uppercase hover:bg-ivory/90 transition-all duration-200 flex items-center gap-2 group active:scale-[0.98]"
            >
              <span>{campaign.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/editorial"
              className="px-6 py-3.5 bg-obsidian/70 backdrop-blur-sm border border-bordergrey/80 text-ivory text-xs tracking-[0.2em] font-medium uppercase hover:bg-obsidian hover:border-ivory transition-all duration-200 active:scale-[0.98]"
            >
              VIEW LOOKBOOK
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
