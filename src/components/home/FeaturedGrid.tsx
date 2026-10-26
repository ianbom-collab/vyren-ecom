"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

export default function FeaturedGrid() {
  const containerRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLAnchorElement>(null);
  const card2Ref = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([headerRef.current, card1Ref.current, card2Ref.current], {
          opacity: 1,
          x: 0,
          y: 0,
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
            y: -16,
            opacity: 0,
            duration: 0.6,
            ease: MOTION.ease.luxury,
            clearProps: "all",
          });
        }

        // Asymmetric dual lift with opposing directional entry
        if (card1Ref.current && card2Ref.current) {
          tl.from(
            card1Ref.current,
            {
              x: -25,
              y: 20,
              opacity: 0,
              duration: 0.85,
              ease: MOTION.ease.luxury,
              clearProps: "all",
            },
            "-=0.2"
          );

          tl.from(
            card2Ref.current,
            {
              x: 25,
              y: 35,
              opacity: 0,
              duration: 0.85,
              ease: MOTION.ease.luxury,
              clearProps: "all",
            },
            "-=0.65"
          );
        }
      });
    },
    { scope: containerRef }
  );

  const capsules = [
    {
      title: "THE OUTERWEAR EDIT",
      subtitle: "3L Technical Laminates & Virgin Wool",
      image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1200&q=80",
      link: "/collections/men",
      cta: "EXPLORE OUTERWEAR",
      ref: card1Ref,
    },
    {
      title: "MODERN TAILORING",
      subtitle: "Deconstructed Shoulders & Fluid Drapes",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
      link: "/collections/women",
      cta: "EXPLORE TAILORING",
      ref: card2Ref,
    },
  ];

  return (
    <section
      ref={containerRef}
      className="w-full py-16 sm:py-24 bg-obsidian border-b border-bordergrey/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-2">
            CURATED CAPSULES
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[0.14em] uppercase text-ivory">
            FEATURED EDITS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {capsules.map((capsule) => (
            <Link
              key={capsule.title}
              ref={capsule.ref}
              href={capsule.link}
              className="group relative h-[520px] sm:h-[620px] bg-graphite overflow-hidden flex items-end p-8 sm:p-12 active:scale-[0.99] transition-transform"
            >
              <Image
                src={capsule.image}
                alt={capsule.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />

              <div className="relative z-10">
                <span className="text-[10px] tracking-[0.25em] uppercase text-warmgrey font-mono block mb-2">
                  {capsule.subtitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-light tracking-[0.12em] uppercase text-ivory mb-4">
                  {capsule.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-medium text-ivory border-b border-ivory pb-1 group-hover:gap-3 transition-all">
                  <span>{capsule.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
