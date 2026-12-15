import {
  IconArchive,
  IconCalendarEvent,
  IconCircleCheck,
  IconFileText,
  IconLock,
  IconTrophy,
} from "@tabler/icons-react";
import type { Icon } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  electionStatusClass,
  electionStatusLabel,
  memberElectionStatusLabel,
} from "@/utils/pemilihan-ketua";

const STATUS_ICON: Record<string, Icon> = {
  DRAFT: IconFileText,
  SCHEDULED: IconCalendarEvent,
  OPEN: IconCircleCheck,
  CLOSED: IconLock,
  PUBLISHED: IconTrophy,
  ARCHIVED: IconArchive,
};

/**
 * Badge status pemilihan (outline + ikon + teks). Varian `member` menyebut
 * PUBLISHED sebagai "Hasil tersedia"; bila hasil hanya untuk pengurus
 * (`resultAdminOnly`) label PUBLISHED menjadi "Selesai".
 */
export function ElectionStatusBadge({
  status,
  audience = "member",
  resultAdminOnly = false,
  className,
}: {
  status: string;
  audience?: "member" | "admin";
  resultAdminOnly?: boolean;
  className?: string;
}) {
  const StatusIcon = STATUS_ICON[status] ?? IconFileText;
  const adminOnlyDone =
    audience === "member" && resultAdminOnly && status === "PUBLISHED";
  const labels =
    audience === "member" ? memberElectionStatusLabel : electionStatusLabel;
  const label = adminOnlyDone ? "Selesai" : (labels[status] ?? status);
  const tone = adminOnlyDone
    ? "border-border text-text-secondary"
    : (electionStatusClass[status] ?? "border-border text-text-secondary");

  return (
    <Badge variant="outline" className={cn("shrink-0", tone, className)}>
      <StatusIcon className="size-3" aria-hidden />
      {label}
    </Badge>
  );
}
