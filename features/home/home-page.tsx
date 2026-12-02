import { HomeContent, ProfileHome } from "./components";
import { HomeLayoutComponent } from "@/components/layout/home-layout";
import { PemilihanHomeBanner } from "@/features/pemilihan-ketua/pemilihan-home-banner";

const HomePage = () => {
  return (
    <HomeLayoutComponent>
      <ProfileHome />
      <PemilihanHomeBanner />
      <HomeContent />
    </HomeLayoutComponent>
  );
};

export default HomePage;
