import { HomeContent, ProfileHome } from "./components";
import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { PemilihanHomeBanner } from "@/features/pemilihan-ketua/pemilihan-home-banner";
import { isElectionEnabled } from "@/lib/env";

const HomePage = () => {
  return (
    <HomeLayoutComponent>
      <ProfileHome />
      {isElectionEnabled && <PemilihanHomeBanner />}
      <HomeContent />
    </HomeLayoutComponent>
  );
};

export default HomePage;
