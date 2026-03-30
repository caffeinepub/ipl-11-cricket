import CategorySection from "../components/CategorySection";
import HeroCarousel from "../components/HeroCarousel";
import NewsletterBand from "../components/NewsletterBand";
import TrendingProducts from "../components/TrendingProducts";
import TrustStrip from "../components/TrustStrip";

export default function BrjwasiHome() {
  return (
    <div>
      <HeroCarousel />
      <TrustStrip />
      <TrendingProducts />
      <CategorySection />
      <NewsletterBand />
    </div>
  );
}
