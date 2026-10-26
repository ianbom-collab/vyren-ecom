import { notFound } from "next/navigation";
import { Metadata } from "next";
import { COLLECTIONS } from "@/data/collections";
import { getProductsByCollection } from "@/data/products";
import CollectionView from "@/components/collections/CollectionView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(COLLECTIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = COLLECTIONS[slug];

  if (!collection) {
    return {
      title: "Collection Not Found — VYREN",
    };
  }

  return {
    title: `${collection.title} — VYREN`,
    description: collection.description,
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = COLLECTIONS[slug];

  if (!collection) {
    notFound();
  }

  const products = getProductsByCollection(slug);

  return <CollectionView collection={collection} initialProducts={products} />;
}
