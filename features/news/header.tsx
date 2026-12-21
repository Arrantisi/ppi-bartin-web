import { NewsBulletinVector } from "@/components/sections/public-news-illustration/news-bulletin-vector";
import { ContentPageHeader } from "@/components/shared/content-page-header";
import { IconHome } from "@/components/shared/icon-home";

const HeaderBerita = () => {
  return (
    <ContentPageHeader
      eyebrow="Portal Berita · PPI Bartın"
      title={
        <>
          Kabar terbaru dari{" "}
          <em className="italic text-landing-lamp-glow">Bartın</em>.
        </>
      }
      description="Pengumuman resmi, info beasiswa, kabar kampus, dan tulisan anggota PPI Bartın dalam satu ruang baca."
      action={<IconHome />}
      illustration={<NewsBulletinVector />}
    />
  );
};

export default HeaderBerita;
