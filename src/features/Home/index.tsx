import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";

import { StatsBar } from "./components/StatsSection";
import { DashboardPreview } from "./components";

import { VideoSection } from "./components/VideoSection";

export const HomePage = () => {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <div className="relative z-20 -mt-7 mb-5 px-4 sm:-mt-9 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <StatsBar />
        </div>
      </div>

      <div className="mt-10 ">
        <VideoSection />
      </div>
      <DashboardPreview />
      {/* <TrustLogos /> */}
      {/* <FinalCTA /> */}
    </div>
  );
};
