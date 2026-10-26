import Image from "next/image";
import { CollectionMeta } from "@/types";

interface CollectionHeaderProps {
  collection: CollectionMeta;
  itemCount: number;
}

export default function CollectionHeader({ collection, itemCount }: CollectionHeaderProps) {
  return (
    <div className="relative w-full bg-rich border-b border-bordergrey/40">
      {/* Background Banner with Dark Luxury Overlay */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden">
        <Image
          src={collection.heroImage}
          alt={collection.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35 filter brightness-75 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />

        {/* Content Container */}
        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-6 sm:px-12 pb-10">
          <span className="text-[10px] tracking-[0.28em] uppercase text-stone font-mono mb-2">
            COLLECTION / {itemCount} PIECES
          </span>
          <h1 className="text-3xl sm:text-5xl font-light tracking-[0.14em] uppercase text-ivory mb-3">
            {collection.title}
          </h1>
          <p className="text-xs sm:text-sm text-warmgrey max-w-2xl tracking-wider leading-relaxed">
            {collection.description}
          </p>
        </div>
      </div>
    </div>
  );
}
