"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useGSAP, gsap, MOTION } from "@/lib/motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const newsletterRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [newsletterRef.current, columnsRef.current?.children || [], bottomRef.current],
          { opacity: 1, y: 0 }
        );
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 92%",
            toggleActions: MOTION.trigger.toggleActions,
          },
        });

        if (newsletterRef.current) {
          tl.from(newsletterRef.current, {
            y: 15,
            opacity: 0,
            duration: 0.65,
            ease: MOTION.ease.smooth,
            clearProps: "all",
          });
        }

        if (columnsRef.current) {
          tl.from(
            columnsRef.current.children,
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
              stagger: 0.07,
              ease: MOTION.ease.smooth,
              clearProps: "all",
            },
            "-=0.3"
          );
        }

        if (bottomRef.current) {
          tl.from(
            bottomRef.current,
            {
              opacity: 0,
              duration: 0.5,
              ease: "none",
              clearProps: "all",
            },
            "-=0.2"
          );
        }
      });
    },
    { scope: containerRef }
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      ref={containerRef}
      className="w-full bg-rich text-warmgrey border-t border-bordergrey/60 pt-16 pb-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Newsletter Section */}
        <div ref={newsletterRef} className="border-b border-bordergrey/40 pb-16 mb-16">
          <div className="max-w-xl">
            <h3 className="text-xs tracking-[0.25em] uppercase text-ivory font-medium mb-2">
              JOIN THE VYREN ARCHIVE
            </h3>
            <p className="text-xs text-stone tracking-wide leading-relaxed mb-6">
              Subscribe to receive private invitations to seasonal presentations, exclusive product capsules, and editorial dispatches.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 py-3 text-xs tracking-[0.18em] uppercase text-ivory font-mono">
                <Check className="w-4 h-4 text-ivory" />
                <span>CONFIRMED. WELCOME TO THE ARCHIVE.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL..."
                  className="flex-1 bg-graphite border border-bordergrey/60 px-4 py-3 text-xs text-ivory placeholder-stone tracking-[0.15em] uppercase focus:outline-none focus:border-ivory font-mono transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-6 py-3 bg-ivory text-obsidian text-xs tracking-[0.2em] uppercase font-medium hover:bg-ivory/90 transition-colors flex items-center gap-2"
                >
                  <span>SUBMIT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <p className="text-[10px] text-stone/80 tracking-wider mt-3 uppercase">
              By subscribing, you agree to our privacy policy and terms of service.
            </p>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div
          ref={columnsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-16 border-b border-bordergrey/40 text-xs tracking-[0.18em] uppercase"
        >
          {/* Col 1: Collections */}
          <div>
            <h4 className="text-ivory font-medium mb-4 tracking-[0.2em]">COLLECTIONS</h4>
            <ul className="space-y-2.5 text-stone">
              <li>
                <Link href="/collections/new-arrivals" className="hover:text-ivory transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections/men" className="hover:text-ivory transition-colors">
                  Men&apos;s Apparel
                </Link>
              </li>
              <li>
                <Link href="/collections/women" className="hover:text-ivory transition-colors">
                  Women&apos;s Apparel
                </Link>
              </li>
              <li>
                <Link href="/collections/footwear" className="hover:text-ivory transition-colors">
                  Footwear
                </Link>
              </li>
              <li>
                <Link href="/collections/accessories" className="hover:text-ivory transition-colors">
                  Leather &amp; Objects
                </Link>
              </li>
              <li>
                <Link href="/collections/kids" className="hover:text-ivory transition-colors">
                  VYREN Junior
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Client Care */}
          <div>
            <h4 className="text-ivory font-medium mb-4 tracking-[0.2em]">CLIENT SERVICES</h4>
            <ul className="space-y-2.5 text-stone">
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Order Inquiries
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Size &amp; Fit Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Garment Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Brand */}
          <div>
            <h4 className="text-ivory font-medium mb-4 tracking-[0.2em]">THE LABEL</h4>
            <ul className="space-y-2.5 text-stone">
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Brand Philosophy
                </Link>
              </li>
              <li>
                <Link href="/editorial" className="hover:text-ivory transition-colors">
                  Campaign Dispatches
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Architectural Spaces
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Material Research
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  Sustainability Ethos
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Dispatch & Social */}
          <div>
            <h4 className="text-ivory font-medium mb-4 tracking-[0.2em]">DISPATCHES</h4>
            <ul className="space-y-2.5 text-stone">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-ivory transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-ivory transition-colors">
                  Twitter / X
                </a>
              </li>
              <li>
                <a href="https://vimeo.com" target="_blank" rel="noopener noreferrer" className="hover:text-ivory transition-colors">
                  Vimeo Journal
                </a>
              </li>
              <li>
                <a href="https://spotify.com" target="_blank" rel="noopener noreferrer" className="hover:text-ivory transition-colors">
                  Atmospheric Audio
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          ref={bottomRef}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] tracking-[0.16em] uppercase text-stone gap-4"
        >
          <div className="flex items-center gap-6">
            <span>&copy; 2026 VYREN. ALL RIGHTS RESERVED.</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hidden sm:inline">OBSIDIAN ARCHIVE</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-warmgrey font-mono">STOREFRONT: GLOBAL (USD)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
