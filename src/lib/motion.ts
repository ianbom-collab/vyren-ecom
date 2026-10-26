import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register ScrollTrigger on client side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({
    autoRefreshEvents: "visibilitychange,DOMContentLoaded,load,resize",
    limitCallbacks: true,
  });
}

export const MOTION = {
  ease: {
    luxury: "power3.out",
    smooth: "power2.out",
    editorial: "expo.out",
    image: "power2.inOut",
  },
  duration: {
    text: 0.75,
    heading: 0.85,
    image: 0.95,
    card: 0.65,
    micro: 0.25,
  },
  stagger: {
    quick: 0.04,
    cards: 0.065,
    loose: 0.1,
  },
  trigger: {
    standard: "top 88%",
    editorial: "top 85%",
    grid: "top 90%",
    toggleActions: "play none none none",
  },
};

export { gsap, ScrollTrigger, useGSAP };
