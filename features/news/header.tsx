import { NewsBulletinVector } from "@/components/sections/public-news-illustration/news-bulletin-vector";
import { ContentPageHeader } from "@/components/shared/content-page-header";
import { IconHome } from "@/components/shared/icon-home";

const HeaderBerita = () => {
  return (
    <ContentPageHeader
      eyebrow="Berita · PPI Bartın"
      title="Kabar terbaru dari Bartın."
      description="Pengumuman resmi, info beasiswa, kabar kampus, dan tulisan anggota."
      action={<IconHome />}
      illustration={<NewsBulletinVector />}
    />
  );
};

export default HeaderBerita;
