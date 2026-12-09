import { AboutSection } from "@/components/home/about-section";
import { CategoryStrip } from "@/components/home/category-strip";
import { FeaturedDishes } from "@/components/home/featured-dishes";
import { HeroSection } from "@/components/home/hero-section";
import { ReviewsSection } from "@/components/home/reviews-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedDishes />
      <CategoryStrip />
      <AboutSection />
      <ReviewsSection />
    </>
  );
}
