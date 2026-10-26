import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";
import RelatedProducts from "@/components/products/RelatedProducts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Object Not Found — VYREN",
    };
  }

  return {
    title: `${product.name} — VYREN`,
    description: product.description,
    openGraph: {
      images: product.images[0] ? [product.images[0]] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Related products from the same category or general catalog
  const relatedProducts = PRODUCTS.filter(
    (p) => p.slug !== product.slug && (p.category === product.category || p.featured)
  ).slice(0, 8);

  return (
    <div className="w-full bg-obsidian min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-8 pb-4">
        <nav className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-stone">
          <Link href="/" className="hover:text-ivory transition-colors">
            HOME
          </Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-ivory transition-colors">
            COLLECTIONS
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.category}`}
            className="hover:text-ivory transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-warmgrey line-clamp-1">{product.name}</span>
        </nav>
      </div>

      {/* Main PDP Stage */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16">
          {/* Left Gallery (60% width on desktop) */}
          <div className="md:col-span-7 lg:col-span-8">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Right Sticky Purchase Rail (40% width on desktop) */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="sticky top-28">
              <ProductInfo product={product} />
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Carousel */}
      <RelatedProducts products={relatedProducts} />
    </div>
  );
}
