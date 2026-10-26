"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

export default function AboutContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const bannerImgRef = useRef<HTMLDivElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const flagshipsRef = useRef<HTMLDivElement>(null);
  const flagshipsGridRef = useRef<HTMLDivElement>(null);

  const flagships = [
    { city: "TOKYO", address: "5-7-22 Minami-Aoyama, Minato-ku", region: "JAPAN" },
    { city: "NEW YORK", address: "42 Mercer Street, SoHo", region: "UNITED STATES" },
    { city: "PARIS", address: "19 Rue de Turenne, Le Marais", region: "FRANCE" },
    { city: "LONDON", address: "14 Conduit Street, Mayfair", region: "UNITED KINGDOM" },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (heroRef.current) gsap.set(heroRef.current.children, { opacity: 1, y: 0 });
        if (bannerImgRef.current) gsap.set(bannerImgRef.current, { scale: 1 });
        if (leftColRef.current) gsap.set(leftColRef.current, { opacity: 1, x: 0 });
        if (rightColRef.current) gsap.set(rightColRef.current, { opacity: 1, x: 0 });
        if (flagshipsGridRef.current) gsap.set(flagshipsGridRef.current.children, { opacity: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero typography cascade
        if (heroRef.current) {
          gsap.from(heroRef.current.children, {
            y: 25,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: MOTION.ease.luxury,
            clearProps: "all",
          });
        }

        // Atelier Banner zoom
        if (bannerRef.current && bannerImgRef.current) {
          gsap.from(bannerImgRef.current, {
            scale: 1.06,
            duration: 1.2,
            ease: MOTION.ease.smooth,
            clearProps: "scale",
            scrollTrigger: {
              trigger: bannerRef.current,
              start: MOTION.trigger.editorial,
              toggleActions: MOTION.trigger.toggleActions,
            },
          });
        }

        // Two-column philosophy opposing slide
        if (philosophyRef.current && leftColRef.current && rightColRef.current) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: philosophyRef.current,
              start: MOTION.trigger.standard,
              toggleActions: MOTION.trigger.toggleActions,
            },
          });

          tl.from(leftColRef.current, {
            x: -25,
            opacity: 0,
            duration: 0.8,
            ease: MOTION.ease.luxury,
            clearProps: "all",
          }).from(
            rightColRef.current,
            {
              x: 25,
              opacity: 0,
              duration: 0.8,
              ease: MOTION.ease.luxury,
              clearProps: "all",
            },
            "-=0.5"
          );
        }

        // Flagship cards stagger
        if (flagshipsRef.current && flagshipsGridRef.current) {
          gsap.from(flagshipsGridRef.current.children, {
            y: 25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: MOTION.ease.luxury,
            clearProps: "all",
            scrollTrigger: {
              trigger: flagshipsRef.current,
              start: MOTION.trigger.standard,
              toggleActions: MOTION.trigger.toggleActions,
            },
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-obsidian min-h-screen py-16 sm:py-24 overflow-hidden">
      {/* Manifesto Hero */}
      <div ref={heroRef} className="max-w-4xl mx-auto px-6 sm:px-12 text-center mb-20 sm:mb-32">
        <span className="text-[10px] tracking-[0.3em] uppercase text-stone font-mono block mb-6">
          ORIGINS &amp; ETHOS
        </span>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-[0.08em] uppercase text-ivory leading-tight mb-8">
          AN ARCHITECTURE OF MODERN UNIFORM
        </h1>
        <p className="text-sm sm:text-base text-warmgrey tracking-wider leading-relaxed max-w-2xl mx-auto">
          Founded on the principle that modern clothing should possess the structural permanence of architecture and the understated utility of industrial design.
        </p>
      </div>

      {/* Full-Bleed Editorial Banner */}
      <div
        ref={bannerRef}
        className="relative h-96 sm:h-[600px] w-full bg-graphite overflow-hidden mb-24 border-y border-bordergrey/30"
      >
        <div ref={bannerImgRef} className="absolute inset-0 w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=2000&q=85"
            alt="VYREN Atelier"
            fill
            priority
            sizes="100vw"
            className="object-cover filter contrast-125 brightness-90"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
      </div>

      {/* Two-Column Philosophy Section */}
      <div ref={philosophyRef} className="max-w-7xl mx-auto px-6 sm:px-12 mb-24 sm:mb-36">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div ref={leftColRef}>
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-stone block mb-3">
              01 // THE SYSTEM
            </span>
            <h2 className="text-2xl sm:text-3xl font-light tracking-[0.12em] uppercase text-ivory mb-6">
              MATERIAL INTEGRITY &amp; FABRICATION
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-warmgrey tracking-wider leading-relaxed">
              <p>
                Every garment is engineered from the yarn level. We work directly with specialized mills in Okayama and Biella to weave heavyweight double-face wools, waterproof micro-ripstop membranes, and 380 GSM garment-dyed organic jersey.
              </p>
              <p className="text-stone">
                Our design language rejects decorative superfluity. Buttons are custom matte horn; closures utilize custom anodized aluminum hardware; seams are taped or bound with architectural precision.
              </p>
            </div>
          </div>

          <div
            ref={rightColRef}
            className="relative aspect-[4/5] bg-rich border border-bordergrey/40 overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80"
              alt="Material Study"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Flagships Directory */}
      <div ref={flagshipsRef} className="max-w-7xl mx-auto px-6 sm:px-12 border-t border-bordergrey/40 pt-16">
        <div className="max-w-xl mb-12">
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-stone block mb-2">
            PHYSICAL HUBS
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[0.12em] uppercase text-ivory mb-4">
            ATELIERS &amp; FLAGSHIPS
          </h2>
          <p className="text-xs text-warmgrey tracking-wider leading-relaxed">
            Spaces designed in collaboration with Brutalist architectural studios, pairing raw poured concrete with blackened steel fixtures.
          </p>
        </div>

        <div ref={flagshipsGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flagships.map((f) => (
            <div key={f.city} className="p-6 bg-rich border border-bordergrey/30">
              <span className="text-[9px] font-mono tracking-[0.2em] text-stone uppercase block mb-1">
                {f.region}
              </span>
              <h3 className="text-lg font-light tracking-[0.14em] uppercase text-ivory mb-3">
                {f.city}
              </h3>
              <p className="text-xs text-warmgrey font-mono leading-relaxed mb-6">
                {f.address}
              </p>
              <span className="text-[10px] font-mono tracking-widest text-stone uppercase">
                DAILY: 11:00 — 19:00
              </span>
            </div>
          ))}
        </div>

        {/* Link to Shop */}
        <div className="mt-16 text-center">
          <Link
            href="/collections/new-arrivals"
            className="inline-flex items-center gap-2 px-8 py-4 bg-ivory text-obsidian text-xs font-medium uppercase tracking-[0.2em] hover:bg-white transition-all group"
          >
            <span>DISCOVER THE LATEST COLLECTION</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
