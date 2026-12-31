import { HomeContent, ProfileHome } from "./components";
import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { PemilihanHomeBanner } from "@/features/pemilihan-ketua/pemilihan-home-banner";
import { isElectionEnabledForMembers } from "@/server/data/election-setting";

const HomePage = async () => {
  const showElection = await isElectionEnabledForMembers();
  return (
    <HomeLayoutComponent>
      <ProfileHome />
      {showElection && <PemilihanHomeBanner />}
      <HomeContent />
    </HomeLayoutComponent>
  );
};

export default HomePage;
