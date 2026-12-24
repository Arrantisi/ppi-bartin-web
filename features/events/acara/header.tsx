import { EventsCalendarVector } from "@/components/sections/public-events-illustration/events-calendar-vector";
import { ContentPageHeader } from "@/components/shared/content-page-header";
import { IconHome } from "@/components/shared/icon-home";

const HeaderAcara = () => {
  return (
    <ContentPageHeader
      eyebrow="Kegiatan · PPI Bartın"
      title="Agenda kegiatan di Bartın."
      description="Jadwal kajian, olahraga, diskusi, dan kegiatan komunitas PPI Bartın."
      action={<IconHome />}
      illustration={<EventsCalendarVector />}
    />
  );
};

export default HeaderAcara;
