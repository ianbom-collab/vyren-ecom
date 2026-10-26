import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import MotionProvider from "@/components/layout/MotionProvider";
import Header from "@/components/layout/Header";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "VYREN — Luxury Contemporary Streetwear & Modern Tailoring",
  description:
    "Independent luxury fashion label specializing in technical outerwear, modern tailoring, elevated essentials, and refined footwear.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-obsidian text-ivory flex flex-col antialiased selection:bg-hoversurface selection:text-ivory">
        <CartProvider>
          <WishlistProvider>
            <MotionProvider>
              <Header />
              <CartDrawer />
              <main className="flex-1 w-full">{children}</main>
              <Footer />
            </MotionProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
