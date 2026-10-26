"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Campaign } from "@/types";
import LookbookCarousel from "./LookbookCarousel";

interface CampaignSectionProps {
  campaign: Campaign;
  reverse?: boolean;
}

export default function CampaignSection({ campaign, reverse = false }: CampaignSectionProps) {
  return (
    <div className="w-full">
      {/* Campaign Feature Card */}
      <section className="relative w-full h-[70vh] min-h-[500px] max-h-[800px] bg-obsidian overflow-hidden flex items-end">
        <div className="absolute inset-0 z-0">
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
          <div className={`max-w-xl ${reverse ? "ml-auto text-right" : ""}`}>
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
                className="px-7 py-3 bg-ivory text-obsidian text-xs tracking-[0.2em] font-medium uppercase hover:bg-ivory/90 transition-colors flex items-center gap-2"
              >
                <span>{campaign.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/editorial"
                className="px-5 py-3 bg-obsidian/60 border border-bordergrey/80 text-ivory text-xs tracking-[0.2em] font-medium uppercase hover:border-ivory transition-colors"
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
