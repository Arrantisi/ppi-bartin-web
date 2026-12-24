"use client";

import { IconHistory } from "@tabler/icons-react";

import { useAuditLog } from "@/hooks/use-pemilihan-ketua";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  auditActionLabel,
  formatElectionDateTime,
} from "@/utils/pemilihan-ketua";

export function ElectionAuditLog({ electionId }: { electionId: string }) {
  const { data: auditLog } = useAuditLog(electionId);
  const logs = auditLog ?? [];

  return (
    <Card className="rounded-2xl border border-landing-border bg-landing-surface/75 shadow-none">
      <CardHeader className="border-b border-landing-border pb-3">
        <CardTitle className="flex items-center gap-2 font-display text-lg font-medium text-landing-fg">
          <IconHistory className="size-4 text-landing-lamp-glow" /> Riwayat aktivitas
        </CardTitle>
      </CardHeader>
      <CardContent>
        {logs.length === 0 ? (
          <p className="text-sm text-landing-cream-muted">Belum ada aktivitas.</p>
        ) : (
          <ol className="space-y-3">
            {logs.map((log) => (
              <li key={log.id} className="flex items-start gap-3 text-sm">
                <span
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-landing-burgundy"
                  aria-hidden
                />
                <div>
                  <p className="text-landing-fg">
                    {auditActionLabel[log.action] ?? log.action}
                  </p>
                  <p className="font-mono text-xs text-landing-cream-muted">
                    {formatElectionDateTime(log.createdAt)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
