"use client";

import type { TgetProfileUser } from "@/server/data/users";
import {
  IconBook2,
  IconCalendar,
  IconMail,
  IconBrandWhatsapp,
  IconBuilding,
  IconClock,
  IconMoon,
  IconChevronRight,
  IconUser,
  IconGenderBigender,
} from "@tabler/icons-react";
import { Switch } from "@/components/ui/switch";
import Link from "next/link";
import { useTheme } from "next-themes";
import { PushNotificationSwitch } from "@/components/push-notification-switch";
import { cn } from "@/lib/utils";

type Props = {
  user: NonNullable<TgetProfileUser>;
};

const InfoRow = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | null | undefined;
}) => (
  <div className="flex items-center gap-3 border-b border-landing-border py-2.5 last:border-b-0">
    <div className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
      <div className="text-landing-lamp-glow [&_svg]:size-4">{icon}</div>
    </div>
    <div className="min-w-0 flex-1">
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-landing-cream-muted">
        {label}
      </p>
      <p className="truncate text-sm font-medium text-landing-fg">
        {value || "—"}
      </p>
    </div>
  </div>
);

const InfoCard = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-4 sm:p-5">
    <h3
      className="mb-2 font-display text-lg font-medium tracking-[-0.015em] text-landing-fg"
      style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
    >
      {title}
    </h3>
    <div>{children}</div>
  </div>
);

const StatCard = ({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
}) => (
  <div className="flex flex-col items-center gap-1.5 rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-4 text-center">
    <div className="flex size-9 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
      <div className="text-landing-lamp-glow [&_svg]:size-4.5">{icon}</div>
    </div>
    <span className="font-mono text-lg font-semibold capitalize text-landing-fg sm:text-xl">
      {value}
    </span>
    <span className="text-xs text-landing-cream-muted">{label}</span>
  </div>
);

export const TabProfil = ({ user }: Props) => {
  const today = new Date();
  const totalKegiatan = user.participants?.length || 0;
  const tahunAktif = user.angkatan
    ? Math.max(1, today.getFullYear() - parseInt(user.angkatan) + 1)
    : 1;

  const { setTheme, resolvedTheme } = useTheme();

  const gender = user.jenisKelamin === "laki-laki" ? "Laki-laki" : "Wanita";

  return (
    <div className="mt-5 flex w-full flex-col gap-4 md:flex-row">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <InfoCard title="Informasi Akademik">
          <InfoRow
            icon={<IconBuilding />}
            label="Universitas"
            value="Bartın Üniversitesi"
          />
          <InfoRow icon={<IconBook2 />} label="Jurusan" value={user.jurusan} />
          <InfoRow
            icon={<IconCalendar />}
            label="Tahun Masuk"
            value={user.angkatan}
          />
        </InfoCard>

        <InfoCard title="Kontak">
          <InfoRow icon={<IconMail />} label="Email" value={user.email} />
          <InfoRow
            icon={<IconBrandWhatsapp />}
            label="WhatsApp"
            value={user.noTelephone}
          />
        </InfoCard>
        <InfoCard title="Pengaturan Cepat">
          <div className="space-y-0">
            <Link
              href="/home/profile/update"
              className="group flex cursor-pointer items-center justify-between border-b border-landing-border py-2.5 transition-colors hover:text-landing-lamp-glow"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                  <IconUser className="size-4 text-landing-lamp-glow" />
                </div>
                <span className="text-sm font-medium text-landing-fg group-hover:text-landing-lamp-glow">
                  Edit profil
                </span>
              </div>
              <IconChevronRight className="size-4 text-landing-cream-muted transition-transform group-hover:translate-x-0.5" />
            </Link>
            <div className="flex items-center justify-between border-b border-landing-border py-2.5">
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75">
                  <IconMoon className="size-4 text-landing-lamp-glow" />
                </div>
                <span className="text-sm font-medium text-landing-fg">
                  Mode gelap
                </span>
              </div>
              <Switch
                checked={resolvedTheme === "dark"}
                onCheckedChange={(checked) =>
                  setTheme(checked ? "dark" : "light")
                }
                className="data-checked:border-landing-burgundy data-checked:bg-landing-burgundy"
              />
            </div>
            <PushNotificationSwitch appearance="landing" className="py-2.5" />
          </div>
        </InfoCard>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="grid grid-cols-3 gap-3">
          <StatCard
            icon={<IconBook2 />}
            value={totalKegiatan}
            label="Kegiatan diikuti"
          />
          <StatCard
            icon={<IconClock />}
            value={tahunAktif}
            label="Tahun aktif"
          />
          <StatCard
            icon={<IconGenderBigender />}
            value={gender}
            label="Jenis Kelamin"
          />
        </div>

        <InfoCard title="Riwayat Kegiatan">
          {user.participants && user.participants.length > 0 ? (
            <div className="space-y-0">
              {user.participants.map((p) => {
                const isPast = new Date(p.event.date) <= today;
                return (
                  <Link
                    href={`/home/acara/${p.event.slug}`}
                    key={p.id}
                    className="group flex max-h-112.5 items-center gap-3 border-b border-landing-border py-2.5 transition-colors last:border-b-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "truncate text-sm font-medium text-landing-fg transition-colors group-hover:text-landing-lamp-glow",
                          isPast && "text-landing-cream-muted",
                        )}
                      >
                        {p.event.judul}
                      </p>
                      <p className="font-mono text-[11px] text-landing-cream-muted">
                        {new Date(p.event.date).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full border border-landing-border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em]",
                        isPast
                          ? "bg-landing-bg/50 text-landing-cream-muted"
                          : "bg-landing-bg/75 text-landing-lamp-glow",
                      )}
                    >
                      {isPast ? "Selesai" : "Akan Datang"}
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="py-2 text-sm text-landing-cream-muted">
              Belum ada kegiatan
            </p>
          )}
        </InfoCard>
      </div>
    </div>
  );
};
