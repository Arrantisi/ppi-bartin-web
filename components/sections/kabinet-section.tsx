import { KabinetSectionClient } from "@/components/sections/kabinet-illustration/kabinet-section-client";
import { getAllKabinet, getKabinetSummary } from "@/server/data/kabinet";

export const KabinetSection = () => {
  const divisions = getAllKabinet();
  const summary = getKabinetSummary();

  return <KabinetSectionClient divisions={divisions} summary={summary} />;
};
