"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  IconChevronLeft,
  IconChevronRight,
  IconDice5,
  IconHierarchy2,
  IconLayoutGrid,
  IconSearch,
  IconUsers,
  IconX,
} from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TKabinetDivision } from "@/types/kabinet";
import { filterKabinetMembers } from "@/utils/kabinet";
import { KabinetMemberCard } from "./kabinet-member-card";
import {
  DivisionEmblemBadge,
  OrganigramLeftFlankVector,
  OrganigramPrimaryCables,
  OrganigramRightFlankVector,
  OrganigramRowCables,
} from "./kabinet-organigram-cables";
import { MemberGenderAvatar } from "./member-gender-avatar";
import { MemberMissingVector } from "./member-missing-vector";

type KabinetOrganigramProps = {
  divisions: TKabinetDivision[];
};

const NODE_TILTS = [-0.85, 0.65, -0.65, 0.8, -0.75, 0.8, -0.7, 0.65, -0.8];

function getShortDisplayName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 2) return fullName;
  return `${parts[0]} ${parts[1]}`;
}

function pickRandomIndex(length: number): number {
  if (length <= 1) return 0;
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    return buffer[0] % length;
  }
  return 0;
}

export function KabinetOrganigram({ divisions }: KabinetOrganigramProps) {
  const reduced = Boolean(useReducedMotion());
  const defaultSlug = divisions[0]?.slug ?? "presidium";

  const [selectedSlug, setSelectedSlug] = useState<string>(defaultSlug);
  const [highlightedMemberSlug, setHighlightedMemberSlug] = useState<
    string | null
  >(null);
  const [rollCount, setRollCount] = useState(0);
  const [viewAll, setViewAll] = useState(false);
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLElement | null>(null);

  const allEntries = useMemo(
    () =>
      divisions.flatMap((division) =>
        division.members.map((member) => ({ member, division })),
      ),
    [divisions],
  );

  const totalMembers = allEntries.length;

  // Sinkronisasi awal dari URL hash (mis. /kabinet#media-kreatif atau alias #bph -> #presidium)
  useEffect(() => {
    const syncFromHash = () => {
      const rawHash = window.location.hash.replace(/^#/, "").trim();
      if (!rawHash) return;
      const normalizedHash = rawHash === "bph" ? "presidium" : rawHash;
      const matched = divisions.find((item) => item.slug === normalizedHash);
      if (matched) {
        setSelectedSlug(matched.slug);
        setViewAll(false);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [divisions]);

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;

  const searchResults = useMemo(
    () => (isSearching ? filterKabinetMembers(divisions, trimmedQuery) : []),
    [divisions, isSearching, trimmedQuery],
  );

  const presidiumDivision = divisions[0];
  const departmentDivisions = divisions.slice(1);

  const activeIndex = Math.max(
    0,
    divisions.findIndex((item) => item.slug === selectedSlug),
  );
  const activeDivision = divisions[activeIndex] ?? divisions[0];

  const activeDeptIdx = departmentDivisions.findIndex(
    (item) => item.slug === selectedSlug,
  );
  const isPresidiumActive = activeDeptIdx === -1;
  const activeDesktopCol: 0 | 1 | 2 | null =
    activeDeptIdx >= 0 ? ((activeDeptIdx % 3) as 0 | 1 | 2) : null;
  const activeDesktopRow =
    activeDeptIdx >= 0 ? Math.floor(activeDeptIdx / 3) : -1;
  const activeMobileSide: 0 | 1 | null =
    activeDeptIdx >= 0 ? ((activeDeptIdx % 2) as 0 | 1) : null;

  const departmentRows = useMemo(
    () => [
      departmentDivisions.slice(0, 3),
      departmentDivisions.slice(3, 6),
      departmentDivisions.slice(6, 9),
    ],
    [departmentDivisions],
  );

  const handleSelectDivision = (
    slug: string,
    options?: { scrollToPanel?: boolean; keepHighlight?: boolean },
  ) => {
    setSelectedSlug(slug);
    if (!options?.keepHighlight) {
      setHighlightedMemberSlug(null);
    }
    setViewAll(false);

    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${slug}`);
      if (options?.scrollToPanel && panelRef.current) {
        panelRef.current.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  };

  const handleStepDivision = (direction: -1 | 1) => {
    if (divisions.length === 0) return;
    const nextIndex =
      (activeIndex + direction + divisions.length) % divisions.length;
    handleSelectDivision(divisions[nextIndex].slug);
  };

  const handleRandomPick = () => {
    if (allEntries.length === 0) return;
    const pool =
      allEntries.length > 1
        ? allEntries.filter(
            (entry) => entry.member.slug !== highlightedMemberSlug,
          )
        : allEntries;
    const picked = pool[pickRandomIndex(pool.length)];
    if (!picked) return;

    setQuery("");
    setRollCount((count) => count + 1);
    setHighlightedMemberSlug(picked.member.slug);
    handleSelectDivision(picked.division.slug, {
      scrollToPanel: true,
      keepHighlight: true,
    });
  };

  const handleMapKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    divisionIndex: number,
  ) => {
    if (
      event.key !== "ArrowRight" &&
      event.key !== "ArrowLeft" &&
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp"
    ) {
      return;
    }

    event.preventDefault();
    let targetIdx = divisionIndex;

    if (divisionIndex === 0) {
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        targetIdx = Math.min(2, divisions.length - 1);
      } else if (event.key === "ArrowLeft") {
        targetIdx = Math.min(1, divisions.length - 1);
      }
    } else {
      const deptPos = divisionIndex - 1;
      if (event.key === "ArrowRight") {
        targetIdx =
          divisionIndex + 1 < divisions.length ? divisionIndex + 1 : 0;
      } else if (event.key === "ArrowLeft") {
        targetIdx = divisionIndex - 1 >= 0 ? divisionIndex - 1 : 0;
      } else if (event.key === "ArrowDown") {
        targetIdx =
          deptPos + 3 < departmentDivisions.length
            ? divisionIndex + 3
            : divisionIndex;
      } else if (event.key === "ArrowUp") {
        targetIdx = deptPos - 3 >= 0 ? divisionIndex - 3 : 0;
      }
    }

    const nextDivision = divisions[targetIdx];
    if (nextDivision) {
      handleSelectDivision(nextDivision.slug);
    }
  };

  const renderDepartmentNode = (division: TKabinetDivision, deptIdx: number) => {
    const isSelected = selectedSlug === division.slug;
    const leadMember = division.members[0];
    const tilt = NODE_TILTS[deptIdx % NODE_TILTS.length] ?? 0;

    return (
      <motion.div
        key={division.id}
        animate={
          reduced
            ? undefined
            : isSelected
              ? { y: -3, rotate: 0, scale: 1.02 }
              : { y: 0, rotate: tilt, scale: 1 }
        }
        whileHover={reduced ? undefined : { y: -4, rotate: 0, scale: 1.025 }}
        whileTap={reduced ? undefined : { y: 1, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className="group relative h-full"
      >
        {/* Stamp offset backplate: tinta gelap saat maroon aktif, maroon saat hover */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-2xl border border-landing-ink transition-all duration-200",
            isSelected
              ? "translate-x-[3px] translate-y-[4px] bg-landing-ink opacity-100"
              : "translate-x-0 translate-y-0 bg-landing-burgundy opacity-0 group-hover:translate-x-[3px] group-hover:translate-y-[4px] group-hover:opacity-100",
          )}
        />

        <button
          type="button"
          onClick={() =>
            handleSelectDivision(division.slug, {
              scrollToPanel:
                typeof window !== "undefined" && window.innerWidth < 768,
            })
          }
          onKeyDown={(event) => handleMapKeyDown(event, deptIdx + 1)}
          aria-pressed={isSelected}
          className={cn(
            "relative flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg sm:p-4",
            isSelected
              ? "border-landing-ink bg-landing-burgundy text-landing-cream"
              : "border-landing-border bg-landing-surface/85 group-hover:border-landing-ink/70 group-hover:bg-landing-surface dark:group-hover:border-landing-fg/40",
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <DivisionEmblemBadge
                  slug={division.slug}
                  className="size-8 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                />
                <span
                  className={cn(
                    "font-mono text-[10.5px] font-bold tracking-[0.08em]",
                    isSelected
                      ? "text-landing-lamp-bright"
                      : "text-landing-lamp-glow",
                  )}
                >
                  {division.code}
                </span>
              </div>

              <span
                className={cn(
                  "font-mono text-[10.5px]",
                  isSelected
                    ? "text-landing-cream/85"
                    : "text-landing-cream-muted",
                )}
              >
                {division.members.length} orang
              </span>
            </div>

            <p
              className={cn(
                "mt-2.5 font-display text-base font-normal leading-snug tracking-[-0.01em] sm:text-[1.1rem]",
                isSelected ? "text-landing-lamp-bright" : "text-landing-fg",
              )}
              style={{
                fontVariationSettings: '"opsz" 72, "SOFT" 45',
              }}
            >
              {division.shortName}
            </p>
          </div>

          {leadMember && (
            <div
              className={cn(
                "mt-3 flex items-center gap-2 border-t pt-2.5",
                isSelected
                  ? "border-landing-cream/20"
                  : "border-landing-border/75",
              )}
            >
              <MemberGenderAvatar
                slug={leadMember.slug}
                name={leadMember.name}
                gender={leadMember.gender}
                avatarUrl={leadMember.avatarUrl}
                size="xs"
                className={cn(
                  "size-6",
                  isSelected
                    ? "border-landing-cream/55"
                    : "border-landing-ink/30",
                )}
              />
              <div className="min-w-0">
                <p
                  className={cn(
                    "truncate font-mono text-[9.5px] uppercase tracking-[0.06em]",
                    isSelected
                      ? "text-landing-lamp-bright/90"
                      : "text-landing-cream-muted",
                  )}
                >
                  Kadep
                </p>
                <p
                  className={cn(
                    "truncate text-[11px] font-medium",
                    isSelected
                      ? "text-landing-cream"
                      : "text-landing-fg-soft",
                  )}
                >
                  {getShortDisplayName(leadMember.name)}
                </p>
              </div>
            </div>
          )}
        </button>
      </motion.div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Toolbar Pencarian Real-Time + Kenalan Acak + Switcher */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-md">
          <label htmlFor="kabinet-search" className="sr-only">
            Cari pengurus berdasarkan nama, jurusan, asal daerah, atau departemen
          </label>
          <IconSearch
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-landing-cream-muted"
          />
          <input
            id="kabinet-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama, jurusan, asal daerah, atau departemen..."
            className="h-10 w-full rounded-full border border-landing-border bg-landing-surface/85 pr-10 pl-10 text-xs text-landing-fg placeholder:text-landing-cream-muted/80 transition-colors focus:border-landing-fg/35 focus:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow sm:text-sm"
          />
          {isSearching && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-2.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-landing-cream-muted transition-colors hover:bg-landing-bg hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              <IconX aria-hidden className="size-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
          <motion.button
            type="button"
            onClick={handleRandomPick}
            whileHover={reduced ? undefined : { y: -1.5, scale: 1.02 }}
            whileTap={reduced ? undefined : { y: 1, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 22 }}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-landing-burgundy/45 bg-landing-burgundy/10 px-3.5 font-mono text-[11px] font-semibold text-landing-burgundy transition-colors hover:bg-landing-burgundy hover:text-landing-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow dark:border-landing-lamp-glow/45 dark:bg-landing-lamp-glow/10 dark:text-landing-lamp-glow dark:hover:bg-landing-burgundy dark:hover:text-landing-cream"
          >
            <motion.span
              key={rollCount}
              initial={reduced ? false : { rotate: -180, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="inline-flex"
            >
              <IconDice5 aria-hidden className="size-4" />
            </motion.span>
            Kenalan Acak
          </motion.button>

          {!isSearching ? (
            <div
              role="group"
              aria-label="Mode tampilan kabinet"
              className="inline-flex items-center rounded-full border border-landing-border bg-landing-surface/75 p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewAll(false)}
                aria-pressed={!viewAll}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow",
                  !viewAll
                    ? "bg-landing-burgundy text-landing-cream"
                    : "text-landing-cream-muted hover:text-landing-fg",
                )}
              >
                <IconHierarchy2 aria-hidden className="size-3.5" />
                Peta
              </button>
              <button
                type="button"
                onClick={() => setViewAll(true)}
                aria-pressed={viewAll}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow",
                  viewAll
                    ? "bg-landing-burgundy text-landing-cream"
                    : "text-landing-cream-muted hover:text-landing-fg",
                )}
              >
                <IconLayoutGrid aria-hidden className="size-3.5" />
                Semua
              </button>
            </div>
          ) : (
            <p
              aria-live="polite"
              className="font-mono text-[11px] text-landing-cream-muted"
            >
              {searchResults.length} dari {totalMembers} pengurus
            </p>
          )}
        </div>
      </div>

      {/* ================================================================= */}
      {/* MODE 1: HASIL PENCARIAN REAL-TIME                                 */}
      {/* ================================================================= */}
      {isSearching ? (
        <section aria-labelledby="kabinet-search-heading">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-landing-border pb-3">
            <h2
              id="kabinet-search-heading"
              className="font-display text-2xl font-normal tracking-[-0.02em] text-landing-fg"
            >
              Hasil &ldquo;{trimmedQuery}&rdquo;
            </h2>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="cursor-pointer font-mono text-[11px] text-landing-lamp-glow underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
            >
              Kembali ke peta
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="py-12 text-center">
              <MemberMissingVector />
              <p className="mt-5 font-display text-2xl font-normal text-landing-fg">
                Nggak ketemu, nih.
              </p>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                Coba kata kunci lain — misalnya nama panggilan, jurusan
                (Psikologi, Teknik Komputer), TÖMER, atau kota asal.
              </p>
              <div className="mt-6 flex justify-center">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setQuery("")}
                  className="rounded-full border-landing-border bg-landing-surface text-landing-fg hover:bg-landing-bg"
                >
                  Reset Pencarian
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.map(({ member, division }, idx) => (
                <KabinetMemberCard
                  key={member.slug}
                  member={member}
                  index={idx}
                  divisionBadge={{
                    code: division.code,
                    shortName: division.shortName,
                  }}
                />
              ))}
            </div>
          )}
        </section>
      ) : viewAll ? (
        /* ================================================================= */
        /* MODE 2: LIHAT SEMUA 10 LINI SEKALIGUS                             */
        /* ================================================================= */
        <div className="divide-y divide-landing-border border-y border-landing-border">
          {divisions.map((division) => (
            <section
              key={division.id}
              id={division.slug}
              aria-labelledby={`all-division-${division.slug}`}
              className="scroll-mt-20 py-8"
            >
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div className="flex items-start gap-3">
                  <DivisionEmblemBadge
                    slug={division.slug}
                    className="mt-1 size-10"
                  />
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-lamp-glow">
                      {division.code} · {division.members.length} pengurus
                    </p>
                    <h2
                      id={`all-division-${division.slug}`}
                      className="mt-0.5 font-display text-2xl font-normal tracking-[-0.02em] text-landing-fg sm:text-3xl"
                    >
                      {division.name}
                    </h2>
                    <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                      {division.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {division.members.map((member, idx) => (
                  <KabinetMemberCard
                    key={member.slug}
                    member={member}
                    index={idx}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* ================================================================= */
        /* MODE 3 (DEFAULT): PETA ORGANIGRAM TERBUKA — SUARASA MAROON & GOLD */
        /* ================================================================= */
        <div className="space-y-10">
          <section
            aria-label="Peta struktur Kabinet Suarasa PPI Bartın"
            className="relative isolate pt-2"
          >
            {/* Pendaran merah maroon Suarasa lembut di belakang Presidium */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-6 -z-10 mx-auto h-64 max-w-2xl"
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at 50% 38%, color-mix(in srgb, var(--landing-burgundy) 18%, transparent) 0%, color-mix(in srgb, var(--landing-lamp-glow) 8%, transparent) 48%, transparent 74%)",
              }}
            />

            {/* LEVEL 1: Puncak Organigram — Presidium diapit vektor 2D beranimasi */}
            {presidiumDivision && (
              <div className="flex flex-col items-center">
                <div className="flex w-full items-center justify-center gap-4 md:gap-8">
                  <OrganigramLeftFlankVector reduced={reduced} />

                  <motion.div
                    animate={
                      reduced
                        ? undefined
                        : isPresidiumActive
                          ? { y: -3, scale: 1.02 }
                          : { y: 0, scale: 1 }
                    }
                    whileHover={reduced ? undefined : { y: -4, scale: 1.025 }}
                    whileTap={reduced ? undefined : { y: 1, scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    className="group relative w-full max-w-md"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-2xl border border-landing-ink transition-all duration-200",
                        isPresidiumActive
                          ? "translate-x-[3px] translate-y-[4px] bg-landing-ink opacity-100"
                          : "translate-x-0 translate-y-0 bg-landing-burgundy opacity-0 group-hover:translate-x-[3px] group-hover:translate-y-[4px] group-hover:opacity-100",
                      )}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        handleSelectDivision(presidiumDivision.slug, {
                          scrollToPanel:
                            typeof window !== "undefined" &&
                            window.innerWidth < 768,
                        })
                      }
                      onKeyDown={(event) => handleMapKeyDown(event, 0)}
                      aria-pressed={isPresidiumActive}
                      className={cn(
                        "relative w-full cursor-pointer rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-2 focus-visible:ring-offset-landing-bg sm:p-5",
                        isPresidiumActive
                          ? "border-landing-ink bg-landing-burgundy text-landing-cream"
                          : "border-landing-border bg-landing-surface/85 group-hover:border-landing-ink/70 group-hover:bg-landing-surface dark:group-hover:border-landing-fg/40",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <DivisionEmblemBadge
                            slug={presidiumDivision.slug}
                            className="size-9 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6"
                          />
                          <span
                            className={cn(
                              "font-mono text-[10.5px] font-bold uppercase tracking-[0.12em]",
                              isPresidiumActive
                                ? "text-landing-lamp-bright"
                                : "text-landing-burgundy dark:text-landing-lamp-glow",
                            )}
                          >
                            {presidiumDivision.code} · Pimpinan Inti
                          </span>
                        </div>

                        <span
                          className={cn(
                            "inline-flex items-center gap-1 font-mono text-[11px]",
                            isPresidiumActive
                              ? "text-landing-cream/85"
                              : "text-landing-cream-muted",
                          )}
                        >
                          <IconUsers aria-hidden className="size-3.5" />
                          {presidiumDivision.members.length} pengurus
                        </span>
                      </div>

                      <p
                        className={cn(
                          "mt-3 font-display text-2xl font-normal tracking-[-0.015em]",
                          isPresidiumActive
                            ? "text-landing-lamp-bright"
                            : "text-landing-fg",
                        )}
                        style={{
                          fontVariationSettings: '"opsz" 72, "SOFT" 45',
                        }}
                      >
                        {presidiumDivision.name}
                      </p>

                      {/* Mini avatar stack 3 pimpinan Presidium */}
                      <div
                        className={cn(
                          "mt-3.5 flex items-center gap-3 border-t pt-3",
                          isPresidiumActive
                            ? "border-landing-cream/20"
                            : "border-landing-border/80",
                        )}
                      >
                        <div className="flex -space-x-2">
                          {presidiumDivision.members.map((leader) => (
                            <MemberGenderAvatar
                              key={leader.slug}
                              slug={leader.slug}
                              name={leader.name}
                              gender={leader.gender}
                              avatarUrl={leader.avatarUrl}
                              size="xs"
                              className={cn(
                                isPresidiumActive
                                  ? "ring-2 ring-landing-burgundy"
                                  : "ring-2 ring-landing-surface",
                              )}
                            />
                          ))}
                        </div>
                        <p
                          className={cn(
                            "truncate font-mono text-[10.5px]",
                            isPresidiumActive
                              ? "text-landing-cream/85"
                              : "text-landing-cream-muted",
                          )}
                        >
                          {presidiumDivision.members
                            .map((leader) => leader.name.split(" ")[0])
                            .join(" · ")}
                        </p>
                      </div>
                    </button>
                  </motion.div>

                  <OrganigramRightFlankVector reduced={reduced} />
                </div>

                {/* Kabel S-curve beranimasi dari Presidium ke 9 departemen */}
                <OrganigramPrimaryCables
                  activeCol={activeDesktopCol}
                  isPresidiumActive={isPresidiumActive}
                  activeMobileSide={activeMobileSide}
                  reduced={reduced}
                />
              </div>
            )}

            {/* LEVEL 2 (DESKTOP/TABLET): 3 Baris × 3 Departemen + kabel S-curve antar baris */}
            <div className="hidden sm:block">
              {departmentRows.map((row, rowIdx) => (
                <div key={`dept-row-${rowIdx}`}>
                  <div className="grid grid-cols-3 gap-4">
                    {row.map((division, colIdx) =>
                      renderDepartmentNode(division, rowIdx * 3 + colIdx),
                    )}
                  </div>
                  {rowIdx < departmentRows.length - 1 && (
                    <OrganigramRowCables
                      rowKey={`row-${rowIdx}`}
                      activeCol={
                        activeDesktopRow > rowIdx ? activeDesktopCol : null
                      }
                      reduced={reduced}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* LEVEL 2 (MOBILE): Grid 2 kolom di bawah kabel cabang 2 sisi */}
            <div className="grid grid-cols-2 gap-3 sm:hidden">
              {departmentDivisions.map((division, idx) =>
                renderDepartmentNode(division, idx),
              )}
            </div>
          </section>

          {/* PANEL ANGGOTA UNIT TERPILIH */}
          <section
            ref={panelRef}
            id="kabinet-member-panel"
            aria-labelledby="selected-division-heading"
            className="scroll-mt-20 border-t border-landing-border pt-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeDivision.id}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <DivisionEmblemBadge
                      slug={activeDivision.slug}
                      className="mt-1 size-11"
                    />
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-lamp-glow">
                        {activeDivision.code} · {activeDivision.members.length}{" "}
                        pengurus
                      </p>
                      <h2
                        id="selected-division-heading"
                        className="mt-0.5 font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-landing-fg sm:text-4xl"
                        style={{
                          fontVariationSettings: '"opsz" 96, "SOFT" 45',
                        }}
                      >
                        {activeDivision.name}
                      </h2>
                      <p className="mt-2 max-w-2xl text-pretty text-xs leading-relaxed text-landing-cream-muted sm:text-sm">
                        {activeDivision.description}
                      </p>
                    </div>
                  </div>

                  {/* Navigasi cepat antar lini */}
                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleStepDivision(-1)}
                      aria-label="Unit sebelumnya"
                      className="h-9 rounded-full border-landing-border bg-landing-surface/75 px-3 text-xs text-landing-fg hover:bg-landing-surface"
                    >
                      <IconChevronLeft aria-hidden className="size-4" />
                      <span className="hidden sm:inline">Sebelumnya</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleStepDivision(1)}
                      aria-label="Unit berikutnya"
                      className="h-9 rounded-full border-landing-border bg-landing-surface/75 px-3 text-xs text-landing-fg hover:bg-landing-surface"
                    >
                      <span className="hidden sm:inline">Berikutnya</span>
                      <IconChevronRight aria-hidden className="size-4" />
                    </Button>
                  </div>
                </div>

                {/* Grid Kartu Anggota */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeDivision.members.map((member, idx) => (
                    <KabinetMemberCard
                      key={member.slug}
                      member={member}
                      index={idx}
                      highlighted={highlightedMemberSlug === member.slug}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      )}
    </div>
  );
}
