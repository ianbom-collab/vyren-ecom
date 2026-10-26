"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function EditorialGallery() {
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
    <section className="w-full py-16 sm:py-24 bg-rich border-b border-bordergrey/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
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
            className="text-xs tracking-[0.2em] uppercase font-medium text-warmgrey hover:text-ivory transition-colors flex items-center gap-2 border-b border-stone/60 pb-1"
          >
            <span>VIEW COMPLETE JOURNAL</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4-Plate Editorial Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {editorialPhotos.map((photo, i) => (
            <div key={i} className="group relative flex flex-col">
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
