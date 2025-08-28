import FeaturedRestaurants from "@/components/landing/featured-restaurants";
import Hero from "@/components/landing/hero";
import RegionalCuisine from "@/components/landing/regional-cuisine";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <RegionalCuisine />
      <FeaturedRestaurants />
    </main>
  );
}
