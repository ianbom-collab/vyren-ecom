import { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About the Label — VYREN",
  description:
    "The architectural design philosophy, material craftsmanship, and ethos of independent luxury label VYREN.",
};

export default function AboutPage() {
  return <AboutContent />;
}
