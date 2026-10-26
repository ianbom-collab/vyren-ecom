"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BrandEditorial() {
  return (
    <section className="w-full py-24 sm:py-32 bg-obsidian border-b border-bordergrey/40 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center">
        <span className="text-[10px] tracking-[0.3em] uppercase text-stone font-mono block mb-6">
          THE MANIFESTO
        </span>
        <blockquote className="text-2xl sm:text-4xl lg:text-5xl font-light tracking-[0.06em] text-ivory leading-tight sm:leading-snug mb-8 uppercase">
          &ldquo;VYREN explores the intersection of contemporary design, understated utility, and modern personal expression.&rdquo;
        </blockquote>
        <p className="text-xs sm:text-sm text-stone tracking-wider leading-relaxed max-w-xl mx-auto mb-10">
          Independent contemporary tailoring and technical outerwear developed with Japanese mills and Italian craftspeople. Built for the rhythm and topography of modern city life.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase font-medium text-ivory border-b border-ivory pb-1.5 hover:gap-3 transition-all"
        >
          <span>READ THE BRAND ESSAY</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
