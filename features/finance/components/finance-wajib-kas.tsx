"use client";

import {
  IconCheck,
  IconChevronDown,
  IconMinus,
  IconSearch,
} from "@tabler/icons-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { TWajibKasReport } from "@/types/finance";

const ALL = "all";

type TStatusFilter = "all" | "lunas" | "tunggakan";

const QUARTERS = ["KUARTAL I", "KUARTAL II", "KUARTAL III", "KUARTAL IV"];

function KasSummary({
  label,
  value,
  tone = "neutral",
  isLanding = false,
}: {
  label: string;
  value: number;
  tone?: "neutral" | "success" | "danger";
  isLanding?: boolean;
}) {
  const toneClass = {
    neutral: isLanding ? "text-landing-fg" : "text-text-primary",
    success: "text-success",
    danger: "text-danger",
  }[tone];

  return (
    <div
      className={cn(
        "rounded-2xl p-4",
        isLanding
          ? "border-2 border-landing-border bg-landing-surface/75"
          : "border border-border",
      )}
    >
      <p
        className={cn(
          isLanding
            ? "font-mono text-[11px] uppercase tracking-[0.12em] text-landing-cream-muted"
            : "footnote text-text-secondary",
        )}
      >
        {label}
      </p>
      <p className={cn("mt-1 font-mono text-2xl font-semibold", toneClass)}>
        {value}
      </p>
    </div>
  );
}

/** Blok D: status pembayaran kas anggota dari tab `WAJIB KAS` bendahara. */
export function FinanceWajibKas({
  report,
  appearance = "default",
}: {
  report: TWajibKasReport | null;
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";
  const [search, setSearch] = useState("");
  const [angkatan, setAngkatan] = useState(ALL);
  const [status, setStatus] = useState<TStatusFilter>("all");
  const [expandedMembers, setExpandedMembers] = useState<Record<string, boolean>>(
    {},
  );

  const toggleMember = (key: string) => {
    setExpandedMembers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const angkatanOptions = useMemo(() => {
    const years = new Set<number>();
    report?.blocks.forEach((block) =>
      block.members.forEach((member) => years.add(member.angkatan)),
    );
    return Array.from(years).sort((a, b) => b - a);
  }, [report]);

  const blocks = useMemo(() => {
    if (!report) return [];
    const query = search.trim().toLowerCase();

    return report.blocks
      .map((block) => ({
        ...block,
        members: block.members.filter((member) => {
          const matchesName =
            !query || member.nama.toLowerCase().includes(query);
          const matchesAngkatan =
            angkatan === ALL || String(member.angkatan) === angkatan;
          const matchesStatus = status === "all" || member.status === status;
          return matchesName && matchesAngkatan && matchesStatus;
        }),
      }))
      .filter((block) => block.members.length > 0);
  }, [report, search, angkatan, status]);

  if (!report) {
    return (
      <p
        className={cn(
          isLanding
            ? "text-sm text-landing-cream-muted"
            : "footnote text-text-secondary",
        )}
      >
        Data WAJIB KAS belum tersedia di spreadsheet bendahara.
      </p>
    );
  }

  const selectTriggerClass = isLanding
    ? "h-10 w-full rounded-xl border-2 border-landing-border bg-landing-surface/75 text-landing-fg focus-visible:ring-landing-lamp-glow sm:w-[170px]"
    : "w-full sm:w-[170px]";
  const selectContentClass = isLanding
    ? "border-landing-border bg-landing-surface text-landing-fg"
    : undefined;
  const thClass = isLanding
    ? "px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-landing-cream-muted"
    : "subheadline px-3 py-2";

  return (
    <div className="space-y-4">
      <p
        className={cn(
          isLanding
            ? "text-xs text-landing-cream-muted"
            : "footnote text-text-secondary",
        )}
      >
        {report.department} · {report.period} · Sumber: tab WAJIB KAS
        (read-only)
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KasSummary
          label="Total anggota"
          value={report.summary.total}
          isLanding={isLanding}
        />
        <KasSummary
          label="Lunas"
          value={report.summary.lunas}
          tone="success"
          isLanding={isLanding}
        />
        <KasSummary
          label="Tunggakan"
          value={report.summary.tunggakan}
          tone="danger"
          isLanding={isLanding}
        />
      </div>

      <div className="flex flex-wrap gap-2.5">
        <div className="relative min-w-[200px] flex-1">
          <IconSearch
            aria-hidden
            className={cn(
              "absolute top-1/2 left-3.5 size-4 -translate-y-1/2",
              isLanding ? "text-landing-cream-muted" : "text-text-disabled",
            )}
          />
          <Input
            type="search"
            aria-label="Cari nama anggota"
            placeholder="Cari nama anggota..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className={cn(
              "pl-9",
              isLanding &&
                "h-10 rounded-xl border-2 border-landing-border bg-landing-surface/75 pl-10 text-landing-fg placeholder:text-landing-cream-muted focus-visible:border-landing-fg/30 focus-visible:ring-landing-lamp-glow",
            )}
          />
        </div>
        <Select value={angkatan} onValueChange={setAngkatan}>
          <SelectTrigger
            size="sm"
            aria-label="Filter angkatan"
            className={selectTriggerClass}
          >
            <SelectValue placeholder="Semua angkatan" />
          </SelectTrigger>
          <SelectContent className={selectContentClass}>
            <SelectItem value={ALL}>Semua angkatan</SelectItem>
            {angkatanOptions.map((year) => (
              <SelectItem key={year} value={String(year)}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={status}
          onValueChange={(value) => setStatus(value as TStatusFilter)}
        >
          <SelectTrigger
            size="sm"
            aria-label="Filter status kas"
            className={selectTriggerClass}
          >
            <SelectValue placeholder="Semua status" />
          </SelectTrigger>
          <SelectContent className={selectContentClass}>
            <SelectItem value="all">Semua status</SelectItem>
            <SelectItem value="lunas">Lunas</SelectItem>
            <SelectItem value="tunggakan">Tunggakan</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {blocks.length === 0 ? (
        <p
          className={cn(
            isLanding
              ? "rounded-2xl border-2 border-landing-border bg-landing-surface/65 p-6 text-center text-sm text-landing-cream-muted"
              : "footnote text-text-secondary",
          )}
        >
          Tidak ada anggota yang cocok dengan filter saat ini.
        </p>
      ) : (
        blocks.map((block, blockIndex) => (
          // Penanggung jawab bisa dipakai lebih dari satu blok angkatan, jadi
          // kuncinya memakai angkatan + posisi blok hasil filter.
          <Card
            key={`${block.members[0].angkatan}-${blockIndex}`}
            className={cn(
              isLanding &&
                "overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75 shadow-none",
            )}
          >
            <CardHeader className="pb-3">
              <CardTitle
                className={cn(
                  isLanding
                    ? "font-display text-lg font-medium tracking-[-0.015em] text-landing-fg"
                    : "subheadline",
                )}
              >
                Angkatan {block.members[0].angkatan}
              </CardTitle>
              <CardDescription
                className={cn(
                  isLanding
                    ? "text-xs text-landing-cream-muted"
                    : "footnote",
                )}
              >
                Penanggung jawab: {block.penanggungJawab || "-"}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {/* Mobile (< lg): compact member rows with expandable 12-month quarter grid */}
              <div className="space-y-2 px-4 pb-4 lg:hidden">
                {block.members.map((member) => {
                  const memberKey = `${member.angkatan}-${member.no}-${member.nama}`;
                  const isExpanded = Boolean(expandedMembers[memberKey]);
                  const paidCount = member.months.filter((m) => m.paid).length;
                  const totalMonths = member.months.length;

                  return (
                    <article
                      key={memberKey}
                      className={cn(
                        "overflow-hidden rounded-xl",
                        isLanding
                          ? "border border-landing-border bg-landing-bg/55"
                          : "border border-border bg-surface",
                      )}
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`kas-detail-${memberKey}`}
                        onClick={() => toggleMember(memberKey)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                          isLanding
                            ? "hover:bg-landing-bg/75"
                            : "hover:bg-surface-hover",
                        )}
                      >
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p
                            className={cn(
                              "truncate text-sm font-medium",
                              isLanding
                                ? "text-landing-fg"
                                : "text-text-primary",
                            )}
                          >
                            {member.nama}
                          </p>
                          <p
                            className={cn(
                              "text-xs",
                              isLanding
                                ? "text-landing-cream-muted"
                                : "text-text-secondary",
                            )}
                          >
                            Lunas{" "}
                            <span className="font-mono tabular-nums">
                              {paidCount}/{totalMonths}
                            </span>{" "}
                            bln
                            {member.tunggakan > 0 ? (
                              <>
                                {" · "}
                                <span className="text-danger">
                                  Tunggakan{" "}
                                  <span className="font-mono tabular-nums">
                                    {member.tunggakan}
                                  </span>
                                </span>
                              </>
                            ) : null}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <Badge
                            variant="outline"
                            className={cn(
                              isLanding &&
                                "border-landing-border bg-landing-bg/65",
                              member.status === "lunas"
                                ? "border-success/30 text-success"
                                : "border-danger/30 text-danger",
                            )}
                          >
                            {member.status === "lunas" ? "Lunas" : "Tunggakan"}
                          </Badge>
                          <IconChevronDown
                            aria-hidden
                            className={cn(
                              "size-4 transition-transform",
                              isLanding
                                ? "text-landing-cream-muted"
                                : "text-text-secondary",
                              isExpanded && "rotate-180",
                            )}
                          />
                        </div>
                      </button>

                      {isExpanded ? (
                        <div
                          id={`kas-detail-${memberKey}`}
                          className={cn(
                            "border-t px-3.5 py-3",
                            isLanding
                              ? "border-landing-border bg-landing-surface/40"
                              : "border-border bg-card",
                          )}
                        >
                          <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2">
                            {QUARTERS.map((quarter, qIndex) => {
                              const quarterMonths = member.months.slice(
                                qIndex * 3,
                                qIndex * 3 + 3,
                              );
                              if (quarterMonths.length === 0) return null;
                              return (
                                <div
                                  key={quarter}
                                  className={cn(
                                    "rounded-lg p-2.5",
                                    isLanding
                                      ? "border border-landing-border bg-landing-bg/50"
                                      : "border border-border bg-surface",
                                  )}
                                >
                                  <p
                                    className={cn(
                                      "mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em]",
                                      isLanding
                                        ? "text-landing-cream-muted"
                                        : "text-text-disabled",
                                    )}
                                  >
                                    {quarter}
                                  </p>
                                  <div className="grid grid-cols-3 gap-1">
                                    {quarterMonths.map((month) => (
                                      <div
                                        key={month.label}
                                        className="flex flex-col items-center gap-0.5 text-center"
                                      >
                                        <span
                                          className={cn(
                                            "font-mono text-[10px]",
                                            isLanding
                                              ? "text-landing-cream-muted"
                                              : "text-text-secondary",
                                          )}
                                        >
                                          {month.label}
                                        </span>
                                        {month.paid ? (
                                          <IconCheck
                                            aria-hidden
                                            className="size-3.5 text-success"
                                          />
                                        ) : (
                                          <IconMinus
                                            aria-hidden
                                            className={cn(
                                              "size-3.5",
                                              isLanding
                                                ? "text-landing-cream-muted/50"
                                                : "text-text-disabled",
                                            )}
                                          />
                                        )}
                                        <span className="sr-only">
                                          {month.paid ? "Lunas" : "Belum bayar"}{" "}
                                          {month.label}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>

              {/* Desktop (lg+): original 17-column matrix table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[1040px] border-collapse text-left">
                  <caption className="sr-only">
                    Status pembayaran kas anggota — penanggung jawab{" "}
                    {block.penanggungJawab || "tidak diketahui"}
                  </caption>
                  <thead>
                    <tr
                      className={cn(
                        "border-y",
                        isLanding
                          ? "border-landing-border bg-landing-bg/55"
                          : "border-border bg-surface",
                      )}
                    >
                      <th scope="col" rowSpan={2} className={thClass}>
                        No
                      </th>
                      <th scope="col" rowSpan={2} className={thClass}>
                        Angkatan
                      </th>
                      <th scope="col" rowSpan={2} className={thClass}>
                        Nama
                      </th>
                      {QUARTERS.map((quarter) => (
                        <th
                          key={quarter}
                          scope="colgroup"
                          colSpan={3}
                          className={cn(
                            thClass,
                            "border-x text-center",
                            isLanding
                              ? "border-landing-border"
                              : "border-border",
                          )}
                        >
                          {quarter}
                        </th>
                      ))}
                      <th
                        scope="col"
                        rowSpan={2}
                        className={cn(thClass, "text-right")}
                      >
                        Tunggakan
                      </th>
                      <th
                        scope="col"
                        rowSpan={2}
                        className={cn(thClass, "text-right")}
                      >
                        Status
                      </th>
                    </tr>
                    <tr
                      className={cn(
                        "border-b",
                        isLanding
                          ? "border-landing-border bg-landing-bg/45"
                          : "border-border bg-surface",
                      )}
                    >
                      {block.members[0].months.map((month) => (
                        <th
                          key={month.label}
                          scope="col"
                          className={cn(
                            "px-2 py-2 text-center",
                            isLanding
                              ? "font-mono text-[10px] uppercase tracking-[0.08em] text-landing-cream-muted"
                              : "footnote",
                          )}
                        >
                          {month.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.members.map((member) => (
                      <tr
                        key={`${member.angkatan}-${member.no}-${member.nama}`}
                        className={cn(
                          "border-b last:border-0",
                          isLanding
                            ? "border-landing-border transition-colors hover:bg-landing-bg/45"
                            : "border-border",
                        )}
                      >
                        <td
                          className={cn(
                            "px-3 py-3 font-mono text-sm",
                            isLanding
                              ? "text-landing-cream-muted"
                              : "text-text-secondary",
                          )}
                        >
                          {member.no}
                        </td>
                        <td
                          className={cn(
                            "px-3 py-3 font-mono text-sm",
                            isLanding ? "text-landing-fg" : "text-text-primary",
                          )}
                        >
                          {member.angkatan}
                        </td>
                        <td className="px-3 py-3">
                          <p
                            className={cn(
                              isLanding
                                ? "text-sm font-medium text-landing-fg"
                                : "body text-text-primary",
                            )}
                          >
                            {member.nama}
                          </p>
                        </td>
                        {member.months.map((month) => (
                          <td
                            key={month.label}
                            className="px-2 py-3 text-center"
                          >
                            {month.paid ? (
                              <IconCheck
                                aria-hidden
                                className="mx-auto size-4 text-success"
                              />
                            ) : (
                              <IconMinus
                                aria-hidden
                                className={cn(
                                  "mx-auto size-4",
                                  isLanding
                                    ? "text-landing-cream-muted/50"
                                    : "text-text-disabled",
                                )}
                              />
                            )}
                            <span className="sr-only">
                              {month.paid ? "Lunas" : "Belum bayar"}{" "}
                              {month.label}
                            </span>
                          </td>
                        ))}
                        <td
                          className={cn(
                            "px-3 py-3 text-right font-mono text-sm",
                            isLanding ? "text-landing-fg" : "text-text-primary",
                          )}
                        >
                          {member.tunggakan}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <Badge
                            variant="outline"
                            className={cn(
                              isLanding &&
                                "border-landing-border bg-landing-bg/65",
                              member.status === "lunas"
                                ? "text-success"
                                : "text-danger",
                            )}
                          >
                            {member.status === "lunas" ? "Lunas" : "Tunggakan"}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
