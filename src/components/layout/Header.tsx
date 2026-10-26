"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, Heart, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import NavigationDrawer from "./NavigationDrawer";
import SearchOverlay from "./SearchOverlay";
import AnnouncementBar from "./AnnouncementBar";

export default function Header() {
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const { wishlist } = useWishlist();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (isHome) {
        const hero = document.getElementById("hero-section");
        if (hero) {
          const rect = hero.getBoundingClientRect();
          // Navbar becomes solid obsidian once scrolled past hero section
          setIsScrolled(rect.bottom <= 80);
          return;
        }
      }
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  return (
    <>
      <header
        className={`${
          isHome ? "fixed top-0 left-0 right-0 z-40 w-full" : "sticky top-0 z-40 w-full"
        } transition-all duration-500 ${
          isTransparent
            ? "bg-transparent border-b border-transparent shadow-none text-ivory"
            : "bg-obsidian/95 backdrop-blur-md border-b border-bordergrey/50 shadow-sm text-ivory"
        }`}
      >
        <AnnouncementBar isTransparent={isTransparent} />
        <div className="w-full px-4 sm:px-8 py-3.5 grid grid-cols-[1fr,auto,1fr] items-center gap-4">
          {/* Left Column: Menu Drawer + Primary Categories */}
          <div className="flex items-center gap-6 justify-start">
            <button
              onClick={() => setIsNavOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-1 -ml-1 text-ivory/80 hover:text-ivory transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-[11px] tracking-[0.2em] font-medium uppercase">
              <Link
                href="/collections/new-arrivals"
                className="text-ivory/80 hover:text-ivory transition-colors py-1"
              >
                NEW
              </Link>
              <Link
                href="/collections/men"
                className="text-ivory/80 hover:text-ivory transition-colors py-1"
              >
                MENS
              </Link>
              <Link
                href="/collections/women"
                className="text-ivory/80 hover:text-ivory transition-colors py-1"
              >
                WOMENS
              </Link>
              <Link
                href="/collections/footwear"
                className="text-ivory/80 hover:text-ivory transition-colors py-1"
              >
                FOOTWEAR
              </Link>
              <Link
                href="/collections/accessories"
                className="text-ivory/80 hover:text-ivory transition-colors py-1"
              >
                ACCESSORIES
              </Link>
            </nav>
          </div>

          {/* Center Column: Distinctive Minimalist Brand Wordmark */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              className="text-xl sm:text-2xl font-normal tracking-[0.35em] uppercase text-ivory hover:opacity-85 transition-opacity select-none"
            >
              VYREN
            </Link>
          </div>

          {/* Right Column: Editorial Link + Search + Wishlist + Cart */}
          <div className="flex items-center justify-end gap-4 sm:gap-5">
            <Link
              href="/editorial"
              className="hidden md:inline-block text-[11px] tracking-[0.2em] font-medium uppercase text-ivory/80 hover:text-ivory transition-colors"
            >
              EDITORIAL
            </Link>

            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search Catalog"
              className="p-1 text-ivory/80 hover:text-ivory transition-colors"
            >
              <Search className="w-4 h-4 stroke-[1.5]" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-1 text-ivory/80 hover:text-ivory transition-colors hidden sm:block"
            >
              <Heart className="w-4 h-4 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-ivory text-obsidian text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              onClick={openCart}
              aria-label={`Shopping Bag (${itemCount} items)`}
              className="relative p-1 text-ivory/80 hover:text-ivory transition-colors flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
              <span className="text-[11px] font-mono tracking-tight text-ivory">
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Slide Drawer */}
      <NavigationDrawer isOpen={isNavOpen} onClose={() => setIsNavOpen(false)} />

      {/* Instant Search Drawer Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
