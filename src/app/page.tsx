
import SiteLayout from "@/components/interface/SiteLayout";

import HomeHero from "@/components/home/HomeHero";
import FeaturedProjects from "@/components/home/FeaturedProjects";

export default function HomePage() {
  return (
    <SiteLayout
      activePage="home"
      headerVariant="overlay"
    >
      <HomeHero />
      <FeaturedProjects />
    </SiteLayout>
  );
}
