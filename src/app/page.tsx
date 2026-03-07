import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Cta } from "@/components/sections/cta";
import { ProductHighlight } from "@/components/sections/product-highlight";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Cta />
      <ProductHighlight />
      <BlogPreview />
      <Footer />
    </main>
  );
}
