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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IconHistory className="size-4 text-accent" /> Riwayat aktivitas
        </CardTitle>
      </CardHeader>
      <CardContent>
        {logs.length === 0 ? (
          <p className="text-sm text-text-disabled">Belum ada aktivitas.</p>
        ) : (
          <ol className="space-y-3">
            {logs.map((log) => (
              <li key={log.id} className="flex items-start gap-3 text-sm">
                <span
                  className="mt-1 size-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden
                />
                <div>
                  <p className="text-text-primary">
                    {auditActionLabel[log.action] ?? log.action}
                  </p>
                  <p className="text-xs text-text-secondary">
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
