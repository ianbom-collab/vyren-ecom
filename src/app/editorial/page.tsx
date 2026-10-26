import { Metadata } from "next";
import { CAMPAIGNS } from "@/data/campaigns";
import EditorialContent from "@/components/editorial/EditorialContent";

export const metadata: Metadata = {
  title: "Editorial & Campaigns — VYREN",
  description:
    "Explore the visual journal, seasonal campaigns, and architectural lookbooks of VYREN.",
};

export default function EditorialPage() {
  return <EditorialContent campaigns={CAMPAIGNS} />;
}
