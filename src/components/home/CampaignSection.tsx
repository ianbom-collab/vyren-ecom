"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Campaign } from "@/types";
import LookbookCarousel from "./LookbookCarousel";
import { useGSAP, gsap, ScrollTrigger, MOTION } from "@/lib/motion";

interface CampaignSectionProps {
  campaign: Campaign;
  reverse?: boolean;
}

export default function CampaignSection({ campaign, reverse = false }: CampaignSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([imageRef.current, contentRef.current], {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: MOTION.trigger.editorial,
            toggleActions: MOTION.trigger.toggleActions,
          },
        });

        if (reverse) {
          // Section 5: Reverse Campaign (Modern Tailoring)
          // Directional slide from right
          if (contentRef.current) {
            tl.from(contentRef.current.children, {
              x: 35,
              opacity: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: MOTION.ease.luxury,
              clearProps: "all",
            });
          }
        } else {
          // Section 3: Primary Campaign (After Dark)
          // Masked image uncover + text slide from left
          if (imageRef.current) {
            tl.from(
              imageRef.current,
              {
                scale: 1.05,
                duration: 1.0,
                ease: MOTION.ease.smooth,
                clearProps: "scale",
              },
              0
            );
          }

          if (contentRef.current) {
            tl.from(
              contentRef.current.children,
              {
                x: -30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.08,
                ease: MOTION.ease.luxury,
                clearProps: "all",
              },
              0.1
            );
          }
        }
      });

      // Desktop-only subtle scroll parallax for reverse campaign
      if (reverse) {
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          if (imageRef.current && sectionRef.current) {
            gsap.to(imageRef.current, {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            });
          }
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full overflow-hidden">
      {/* Campaign Feature Card */}
      <section
        ref={sectionRef}
        className="relative w-full h-[70vh] min-h-[500px] max-h-[800px] bg-obsidian overflow-hidden flex items-end"
      >
        <div ref={imageRef} className="absolute inset-0 z-0 will-change-transform">
          <Image
            src={campaign.heroImage}
            alt={campaign.title}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pb-14 sm:pb-16">
          <div
            ref={contentRef}
            className={`max-w-xl ${reverse ? "ml-auto text-right" : ""}`}
          >
            <span className="text-[10px] tracking-[0.25em] uppercase text-warmgrey font-mono block mb-2">
              {campaign.subtitle}
            </span>
            <h2 className="text-2xl sm:text-4xl font-light tracking-[0.1em] uppercase text-ivory mb-3">
              {campaign.title}
            </h2>
            <p className="text-xs sm:text-sm text-ivory/80 tracking-wide leading-relaxed mb-6">
              {campaign.description}
            </p>
            <div className={`flex items-center gap-4 ${reverse ? "justify-end" : ""}`}>
              <Link
                href={campaign.ctaLink}
                className="px-7 py-3 bg-ivory text-obsidian text-xs tracking-[0.2em] font-medium uppercase hover:bg-ivory/90 transition-all flex items-center gap-2 group active:scale-[0.98]"
              >
                <span>{campaign.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="/editorial"
                className="px-5 py-3 bg-obsidian/60 border border-bordergrey/80 text-ivory text-xs tracking-[0.2em] font-medium uppercase hover:border-ivory transition-colors active:scale-[0.98]"
              >
                LOOKBOOK
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Synchronized 8-look Lookbook Reel */}
      <LookbookCarousel
        images={campaign.lookbookImages}
        campaignTitle={campaign.title}
      />
    </div>
  );
}
