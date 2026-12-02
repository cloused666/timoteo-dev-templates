import Hero from "@/app/components/Hero";
import Features from "@/app/components/Features";
import ProductGrid from "@/app/components/ProductGrid";
import Discounts from "@/app/components/Discounts";
import Testimonials from "@/app/components/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <ProductGrid />
      <Discounts />
      <Testimonials />
    </main>
  );
}
