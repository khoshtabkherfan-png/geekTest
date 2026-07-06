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
      <div className="mt-1 mb-4 px-2 rounded-full">
        <StatsBar />
      </div>
      <div className="m-6 ">
        <VideoSection />
      </div>
      <DashboardPreview />
      {/* <TrustLogos /> */}
      {/* <FinalCTA /> */}
    </div>
  );
};
