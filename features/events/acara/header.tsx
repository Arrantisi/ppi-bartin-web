import { EventsCalendarVector } from "@/components/sections/public-events-illustration/events-calendar-vector";
import { ContentPageHeader } from "@/components/shared/content-page-header";
import { IconHome } from "@/components/shared/icon-home";

const HeaderAcara = () => {
  return (
    <ContentPageHeader
      eyebrow="Portal Kegiatan · PPI Bartın"
      title={
        <>
          Agenda kegiatan di{" "}
          <em className="italic text-landing-lamp-glow">Bartın</em>.
        </>
      }
      description="Temukan jadwal kajian, olahraga, diskusi, dan kegiatan komunitas PPI Bartın terdekat — daftar cukup satu klik."
      action={<IconHome />}
      illustration={<EventsCalendarVector />}
    />
  );
};

export default HeaderAcara;
