import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProductsPreview } from "@/components/home/ProductsPreview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ProductsPreview />
    </>
  );
}
