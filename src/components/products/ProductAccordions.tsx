"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Product } from "@/types";

interface ProductAccordionsProps {
  product: Product;
}

export default function ProductAccordions({ product }: ProductAccordionsProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    details: true,
    fit: false,
    shipping: false,
  });

  const toggle = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full border-t border-bordergrey/40 divide-y divide-bordergrey/40">
      {/* 1. Details & Construction */}
      <div className="py-4">
        <button
          onClick={() => toggle("details")}
          className="w-full flex items-center justify-between text-left text-xs uppercase tracking-[0.16em] font-medium text-ivory hover:text-warmgrey transition-colors"
        >
          <span>PRODUCT DETAILS</span>
          <ChevronDown
            className={`w-4 h-4 text-stone transition-transform duration-200 ${
              openSections.details ? "rotate-180" : ""
            }`}
          />
        </button>
        {openSections.details && (
          <div className="pt-3 pb-1 text-xs text-warmgrey tracking-wider leading-relaxed space-y-2">
            <p>{product.description}</p>
            {product.details && product.details.length > 0 && (
              <ul className="list-disc pl-4 space-y-1 text-stone pt-2">
                {product.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            )}
            {product.materials && product.materials.length > 0 && (
              <p className="text-[11px] font-mono text-stone pt-1">
                COMPOSITION: {product.materials.join(", ")}
              </p>
            )}
          </div>
        )}
      </div>

      {/* 2. Fit & Silhouette */}
      <div className="py-4">
        <button
          onClick={() => toggle("fit")}
          className="w-full flex items-center justify-between text-left text-xs uppercase tracking-[0.16em] font-medium text-ivory hover:text-warmgrey transition-colors"
        >
          <span>FIT & SILHOUETTE</span>
          <ChevronDown
            className={`w-4 h-4 text-stone transition-transform duration-200 ${
              openSections.fit ? "rotate-180" : ""
            }`}
          />
        </button>
        {openSections.fit && (
          <div className="pt-3 pb-1 text-xs text-warmgrey tracking-wider leading-relaxed space-y-2">
            <p>
              Cut with an architectural, relaxed drop-shoulder profile. Engineered to layer seamlessly over knitwear or tailored shirts.
            </p>
            <p className="text-stone">
              Model is 6&apos;1&quot; (185cm) wearing a size Medium. For a closer tailored fit, select one size smaller than your standard sizing.
            </p>
          </div>
        )}
      </div>

      {/* 3. Shipping & Returns */}
      <div className="py-4">
        <button
          onClick={() => toggle("shipping")}
          className="w-full flex items-center justify-between text-left text-xs uppercase tracking-[0.16em] font-medium text-ivory hover:text-warmgrey transition-colors"
        >
          <span>SHIPPING & RETURNS</span>
          <ChevronDown
            className={`w-4 h-4 text-stone transition-transform duration-200 ${
              openSections.shipping ? "rotate-180" : ""
            }`}
          />
        </button>
        {openSections.shipping && (
          <div className="pt-3 pb-1 text-xs text-warmgrey tracking-wider leading-relaxed space-y-2">
            <p>
              Complimentary express courier shipping on orders over $300. Orders placed before 2 PM EST ship same business day.
            </p>
            <p className="text-stone">
              Domestic returns accepted within 14 days of delivery in pristine, unworn condition with all garment tags and original packaging attached. Footwear returns must include undisturbed dust bags and original branded shoe box.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
