
import SiteLayout from "@/components/interface/SiteLayout";

import HomeHero from "@/components/home/HomeHero";
import HomeTerminalExplorer from "@/components/home/HomeTerminalExplorer";

export default function HomePage() {
  return (
    <SiteLayout
      activePage="home"
      headerVariant="overlay"
    >
      <HomeHero />
      <HomeTerminalExplorer />
    </SiteLayout>
  );
}
