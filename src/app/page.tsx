import EditorialHero from "@/components/home/EditorialHero";
import ProductCarousel from "@/components/home/ProductCarousel";
import CampaignSection from "@/components/home/CampaignSection";
import FeaturedGrid from "@/components/home/FeaturedGrid";
import EditorialGallery from "@/components/home/EditorialGallery";
import BrandEditorial from "@/components/home/BrandEditorial";
import { CAMPAIGNS } from "@/data/campaigns";
import { PRODUCTS } from "@/data/products";

export default function HomePage() {
  const heroCampaign = CAMPAIGNS[0];
  const afterDarkCampaign = CAMPAIGNS[1];
  const tailoringCampaign = CAMPAIGNS[2];

  const newArrivals = PRODUCTS.filter((p) => p.isNew || p.featured).slice(0, 8);
  const footwearAndAccessories = PRODUCTS.filter(
    (p) => p.category === "footwear" || p.category === "accessories"
  ).slice(0, 8);

  return (
    <div className="w-full bg-obsidian flex flex-col">
      {/* 1. Main Full-Width Editorial Hero */}
      <EditorialHero campaign={heroCampaign} />

      {/* 2. Horizontal New Arrivals Showcase */}
      <ProductCarousel
        title="LATEST RELEASES"
        subtitle="AUTUMN / WINTER 2026"
        viewAllLink="/collections/new-arrivals"
        products={newArrivals}
      />

      {/* 3. Featured Campaign 1 + 8-Look Lookbook Reel */}
      <CampaignSection campaign={afterDarkCampaign} />

      {/* 4. Capsule Grids (Outerwear & Modern Tailoring) */}
      <FeaturedGrid />

      {/* 5. Featured Campaign 2 + 8-Look Lookbook Reel */}
      <CampaignSection campaign={tailoringCampaign} reverse />

      {/* 6. Editorial Multi-Image Architectural Gallery */}
      <EditorialGallery />

      {/* 7. Product Discovery: Footwear & Accessories */}
      <ProductCarousel
        title="FOOTWEAR & OBJECTS"
        subtitle="UTILITY & ARCHITECTURE"
        viewAllLink="/collections/footwear"
        products={footwearAndAccessories}
        animationVariant="soft-scale"
      />

      {/* 8. Brand Editorial Manifesto */}
      <BrandEditorial />
    </div>
  );
}
