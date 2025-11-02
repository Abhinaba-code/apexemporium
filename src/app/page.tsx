import HeroSection from "@/components/hero-section";
import ProductSection from "@/components/product-section";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <HeroSection />
      <ProductSection />
    </div>
  );
}
