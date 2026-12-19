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

function StatCard({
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
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
          {label}
        </p>
        <span className="text-accent">{icon}</span>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-text-primary">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-text-secondary">{hint}</p>}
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
      <span className="mt-0.5 text-text-disabled">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
          {label}
        </p>
        <div className="text-sm text-text-primary">{value}</div>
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
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
      >
        <IconArrowLeft className="size-4" aria-hidden />
        Kembali ke daftar
      </Link>
      <span className="text-text-disabled">/</span>
      <Badge
        variant="outline"
        className={cn("capitalize", electionStatusClass[election.status])}
      >
        {electionStatusLabel[election.status] ?? election.status}
      </Badge>
      {election.period && <Badge variant="secondary">{election.period}</Badge>}
    </div>
  );
}

export function ElectionStats({ election }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        label="Calon"
        value={election.candidates.length}
        hint="Kandidat terdaftar"
        icon={<IconUsers className="size-4" />}
      />
      <StatCard
        label="Suara masuk"
        value={election._count?.receipts ?? 0}
        hint="Pemilih yang sudah memilih"
        icon={<IconCheck className="size-4" />}
      />
      <StatCard
        label="Pemilih"
        value={election.eligibleCount ?? "-"}
        hint={voterScopeLabel[election.voterScope] ?? election.voterScope}
        icon={<IconUsers className="size-4" />}
      />
      <StatCard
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
    <Card className={className}>
      <CardHeader>
        <CardTitle>Informasi pemilihan</CardTitle>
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
