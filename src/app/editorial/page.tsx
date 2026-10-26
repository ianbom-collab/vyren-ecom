import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import { CAMPAIGNS } from "@/data/campaigns";
import LookbookCarousel from "@/components/home/LookbookCarousel";

export const metadata: Metadata = {
  title: "Editorial & Campaigns — VYREN",
  description:
    "Explore the visual journal, seasonal campaigns, and architectural lookbooks of VYREN.",
};

export default function EditorialPage() {
  return (
    <div className="w-full bg-obsidian min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Page Header */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <span className="text-[10px] tracking-[0.25em] uppercase text-stone font-mono block mb-3">
            THE JOURNAL / ARCHIVE
          </span>
          <h1 className="text-3xl sm:text-5xl font-light tracking-[0.12em] uppercase text-ivory mb-6">
            EDITORIALS &amp; CAMPAIGNS
          </h1>
          <p className="text-xs sm:text-sm text-warmgrey tracking-wider leading-relaxed">
            A visual documentation of contemporary uniform, architectural tailoring, and technical outerwear photographed in metropolitan Brutalist settings.
          </p>
        </div>

        {/* Campaign Stories */}
        <div className="space-y-24 sm:space-y-36">
          {CAMPAIGNS.map((campaign, index) => (
            <div key={campaign.id} className="flex flex-col border-b border-bordergrey/30 pb-20">
              {/* Campaign Hero Image */}
              <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-graphite overflow-hidden mb-8 border border-bordergrey/30">
                <Image
                  src={campaign.heroImage}
                  alt={campaign.title}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-end">
                  <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-stone mb-2">
                    DISPATCH {campaign.subtitle}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-light tracking-[0.14em] uppercase text-ivory mb-4">
                    {campaign.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-warmgrey max-w-xl mb-6">
                    {campaign.description}
                  </p>
                  <Link
                    href={campaign.ctaLink}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-medium text-ivory border-b border-ivory pb-1 w-fit hover:gap-3 transition-all"
                  >
                    <span>{campaign.ctaText || "EXPLORE THE COLLECTION"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Lookbook Reel */}
              <div className="mt-4">
                <LookbookCarousel
                  images={campaign.lookbookImages}
                  campaignTitle={campaign.title}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
