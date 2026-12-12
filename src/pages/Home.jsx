import { useState, useEffect } from "react";
import CategoryNav from "../components/CategoryNav.jsx";
import { useBannerStore } from "@/store/banner.store";
import BannerSlider from "../components/BannerSlider.jsx";
import CategorySlider from "../components/CategorySlider.jsx";
import SubcategoryList from "../components/SubcategoryList.jsx";
import PromoSection from "@/components/PromoSection.jsx";
import RecentProductsCarousel from "@/components/RecentProductsCarousel.jsx";
import TopProductsCarousel from "@/components/TopProductsCarousel.jsx";
import Seo from "../components/Seo.jsx";
import { seoContent } from "../lib/seoContent.js";
import { organizationJsonLd, websiteJsonLd } from "../lib/seo.js";

const homeJsonLd = [organizationJsonLd(), websiteJsonLd()];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { banners, fetchactiveBanners } = useBannerStore();

  useEffect(() => {
    fetchactiveBanners();
  }, []);

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden bg-white">
      <Seo {...seoContent.home} jsonLd={homeJsonLd} />
      <h1 className="sr-only">
        Bulkwala – Wholesale Mobile Covers, Tempered Glass &amp; Mobile
        Accessories
      </h1>

      {/* 🔹 Category Navigation */}

      <section className="w-full max-w-[100vw] mx-auto px-0 pt-3 pb-2 md:max-w-7xl md:px-4 md:py-8">
        {/* min-heights = the loaded height at each breakpoint, so nothing
            below jumps while categories / products are still loading */}
        <div className="min-h-[98px] md:min-h-[130px] xl:min-h-[115px]">
          <CategoryNav
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>
      </section>

      {/* 🔹 Top Banner Slider - Only show if no category selected */}
      {!selectedCategory && (
        <section className="w-full max-w-[100vw] mx-auto px-3 py-3 md:max-w-7xl md:px-4 md:py-4">
          <BannerSlider position="top" />
        </section>
      )}

      {/* 🔹 Category Slider - Only show if category is selected */}
      {selectedCategory && (
        <section className="w-full max-w-[100vw] mx-auto px-3 md:max-w-7xl md:px-4">
          <CategorySlider category={selectedCategory} defaultBanners={banners} />
        </section>
      )}

      {/* 🔹 Subcategories */}
      <section className="w-full max-w-[100vw] mx-auto px-0 py-3 md:max-w-7xl md:px-4 md:py-5">
        <div className={selectedCategory ? "" : "min-h-[165px] sm:min-h-[185px] md:min-h-[233px]"}>
          <SubcategoryList category={selectedCategory} />
        </div>
      </section>

      {/* 🔹 Recent Products */}
      <section className="w-full max-w-[100vw] mx-auto px-0 py-3 md:max-w-7xl md:px-4 md:py-5">
        <div className="min-h-[335px] sm:min-h-[477px] md:min-h-[522px]">
          <RecentProductsCarousel />
        </div>
      </section>

      {/* 🔹 Promo Section (Mid Banners) */}
      <section className="w-full max-w-[100vw] mx-auto md:max-w-7xl">
        <PromoSection />
      </section>

      {/* 🔹 Top Products */}
      <section className="w-full max-w-[100vw] mx-auto px-0 py-3 md:max-w-7xl md:px-4 md:py-5">
        <TopProductsCarousel />
      </section>

      {/* 🔹 Bottom Banner Slider - Only show if no category selected */}
      {!selectedCategory && (
        <section className="w-full max-w-[100vw] mx-auto px-3 py-3 md:max-w-7xl md:px-4 md:py-4">
          <BannerSlider position="bottom" />
        </section>
      )}
    </div>
  );
}
