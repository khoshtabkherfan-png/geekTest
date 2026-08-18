import Seo from "@/components/Seo";
import { SITE } from "@/shared/seo/site";
import { PAGE_SEO } from "@/shared/seo/pages";

import { HeroSection } from "./components/HeroSection";
import { StatsBar } from "./components/StatsSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { VideoSection } from "./components/VideoSection";
import FaqSection from "./components/FaqSection";
import RoleProductTour from "./components/RoleProductTour/inde";

export const HomePage = () => {
  return (
    <>
      <Seo
        title={SITE.defaultTitle}
        description={PAGE_SEO.home.description}
        path={PAGE_SEO.home.path}
        disableTitleTemplate
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: SITE.defaultTitle,
          description: PAGE_SEO.home.description,
          url: `${SITE.url}/`,
          inLanguage: "fa-IR",
          isPartOf: {
            "@type": "WebSite",
            name: SITE.name,
            url: SITE.url,
          },
          about: {
            "@type": "Thing",
            name: "مشاوره کنکور",
          },
        }}
      />

      <div className="flex flex-col">
        <HeroSection />

        <div className="relative z-20 mt-6 mb-5 px-4 ">
          <div className="mx-auto max-w-6xl">
            <StatsBar />
          </div>
        </div>

        <FeaturesSection />
        <RoleProductTour />
        <VideoSection />
        <FaqSection />
      </div>
    </>
  );
};

export default HomePage;
