"use client";

import Link from "next/link";

interface AnnouncementBarProps {
  isTransparent?: boolean;
}

export default function AnnouncementBar({ isTransparent = false }: AnnouncementBarProps) {
  return (
    <aside
      aria-label="Announcement"
      className={`w-full text-[9px] sm:text-[10px] tracking-[0.18em] uppercase py-1.5 text-center flex items-center justify-center px-4 overflow-hidden whitespace-nowrap transition-colors duration-500 ${
        isTransparent
          ? "bg-transparent border-b border-white/10 text-ivory/80"
          : "bg-[#0a0a0a] border-b border-bordergrey/30 text-stone"
      }`}
    >
      <Link
        href="/collections/new-arrivals"
        className="hover:text-ivory transition-colors duration-200 truncate"
      >
        <span className="hidden sm:inline">AUTUMN / WINTER 2026 DISCOVERY &bull; </span>
        <span>COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING OVER $250</span>
      </Link>
    </aside>
  );
}
