import Link from "next/link";
import {
  IconArrowLeft,
  IconCalendar,
  IconCheck,
  IconClock,
  IconEye,
  IconFileText,
  IconTrophy,
  IconUsers,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useElectionAdminBasePath } from "@/hooks/use-pemilihan-ketua";
import { cn } from "@/lib/utils";
import type { TAdminElectionDetail } from "@/types/pemilihan-ketua";
import {
  electionStatusClass,
  electionStatusLabel,
  formatElectionDateTime,
  resultVisibilityLabel,
  voterScopeLabel,
  winnerRuleLabel,
} from "@/utils/pemilihan-ketua";

function StatCell({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-landing-surface/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
          {label}
        </p>
        <span className="text-landing-lamp-glow">{icon}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-landing-fg">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-landing-cream-muted">{hint}</p>}
    </div>
  );
}

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-2">
      <span className="mt-0.5 text-landing-lamp-glow">{icon}</span>
      <div className="min-w-0">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
          {label}
        </p>
        <div className="mt-0.5 text-sm text-landing-fg">{value}</div>
      </div>
    </div>
  );
}

type Props = { election: TAdminElectionDetail };

export function ElectionHeader({ election }: Props) {
  const basePath = useElectionAdminBasePath();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href={basePath}
        className="inline-flex items-center gap-1.5 text-sm text-landing-cream-muted transition-colors hover:text-landing-fg"
      >
        <IconArrowLeft className="size-4" aria-hidden />
        Kembali ke daftar
      </Link>
      <span className="text-landing-cream-muted/50">/</span>
      <Badge
        variant="outline"
        className={cn("capitalize", electionStatusClass[election.status])}
      >
        {electionStatusLabel[election.status] ?? election.status}
      </Badge>
      {election.period && (
        <Badge
          variant="outline"
          className="border-landing-border bg-landing-bg/65 text-landing-fg-soft"
        >
          {election.period}
        </Badge>
      )}
    </div>
  );
}

export function ElectionStats({ election }: Props) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-landing-border bg-landing-border lg:grid-cols-4">
      <StatCell
        label="Calon"
        value={election.candidates.length}
        hint="Kandidat terdaftar"
        icon={<IconUsers className="size-4" />}
      />
      <StatCell
        label="Suara masuk"
        value={election._count?.receipts ?? 0}
        hint="Pemilih yang sudah memilih"
        icon={<IconCheck className="size-4" />}
      />
      <StatCell
        label="Pemilih"
        value={election.eligibleCount ?? "-"}
        hint={voterScopeLabel[election.voterScope] ?? election.voterScope}
        icon={<IconUsers className="size-4" />}
      />
      <StatCell
        label="Aturan"
        value={
          election.winnerRule === "ABSOLUTE_MAJORITY" ? ">50%" : "Plurality"
        }
        hint={
          election.quorumPercent
            ? `Quorum ${election.quorumPercent}%`
            : "Tanpa quorum"
        }
        icon={<IconTrophy className="size-4" />}
      />
    </div>
  );
}

export function ElectionInfoCard({
  election,
  className,
}: Props & { className?: string }) {
  return (
    <Card
      className={cn(
        "rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none",
        className,
      )}
    >
      <CardHeader className="border-b border-landing-border pb-3">
        <CardTitle className="font-display text-lg font-medium text-landing-fg">
          Informasi pemilihan
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
        <InfoRow
          label="Jadwal buka"
          value={formatElectionDateTime(election.openAt)}
          icon={<IconCalendar className="size-4" />}
        />
        <InfoRow
          label="Jadwal tutup"
          value={formatElectionDateTime(election.closeAt)}
          icon={<IconClock className="size-4" />}
        />
        <InfoRow
          label="Aturan menang"
          value={winnerRuleLabel[election.winnerRule] ?? election.winnerRule}
          icon={<IconTrophy className="size-4" />}
        />
        <InfoRow
          label="Cakupan pemilih"
          value={voterScopeLabel[election.voterScope] ?? election.voterScope}
          icon={<IconUsers className="size-4" />}
        />
        <InfoRow
          label="Visibilitas hasil"
          value={
            resultVisibilityLabel[election.resultVisibility] ??
            election.resultVisibility
          }
          icon={<IconEye className="size-4" />}
        />
        <InfoRow
          label="Slug"
          value={<span className="font-mono text-xs">{election.slug}</span>}
          icon={<IconFileText className="size-4" />}
        />
      </CardContent>
    </Card>
  );
}
