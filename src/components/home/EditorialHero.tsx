"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Campaign } from "@/types";

interface EditorialHeroProps {
  campaign: Campaign;
}

export default function EditorialHero({ campaign }: EditorialHeroProps) {
  return (
    <section className="relative w-full h-[88vh] min-h-[580px] max-h-[960px] bg-obsidian overflow-hidden flex items-end">
      {/* Background Campaign Media */}
      <div className="absolute inset-0 z-0">
        <Image
          src={campaign.heroImage}
          alt={campaign.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-90 contrast-110"
        />
        {/* Subtle Luxury Gradient Overlay for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/20" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pb-16 sm:pb-20">
        <div className="max-w-2xl">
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
              className="px-8 py-3.5 bg-ivory text-obsidian text-xs tracking-[0.2em] font-medium uppercase hover:bg-ivory/90 transition-all duration-200 flex items-center gap-2"
            >
              <span>{campaign.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/editorial"
              className="px-6 py-3.5 bg-obsidian/70 backdrop-blur-sm border border-bordergrey/80 text-ivory text-xs tracking-[0.2em] font-medium uppercase hover:bg-obsidian hover:border-ivory transition-all duration-200"
            >
              VIEW LOOKBOOK
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
