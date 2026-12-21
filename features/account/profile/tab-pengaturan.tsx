"use client";

import type { TgetProfileUser } from "@/server/data/users";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "next-themes";
import { authClient } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { PushNotificationSwitch } from "@/components/push-notification-switch";
import { useCurrentUserRole } from "@/hooks/use-current-role";
import {
  IconUser,
  IconMail,
  IconMoon,
  IconBellRinging,
  IconLanguage,
  IconChevronRight,
  IconMessage,
  IconInfoCircle,
  IconLogout,
  IconDownload,
  IconInbox,
  IconLayoutDashboard,
  IconCrown,
} from "@tabler/icons-react";
import { usePWAInstallTourContext } from "@/hooks/pwa-install-tour-context";
import { cn } from "@/lib/utils";

type Props = {
  user: NonNullable<TgetProfileUser>;
};

const GroupHeader = ({ title }: { title: string }) => (
  <h3 className="mb-2 px-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-landing-cream-muted">
    {title}
  </h3>
);

const iconWrap =
  "flex shrink-0 items-center justify-center rounded-xl border border-landing-border bg-landing-bg/75 p-2 text-landing-lamp-glow";

const destructiveIconWrap =
  "flex shrink-0 items-center justify-center rounded-xl border border-destructive/30 bg-destructive-subtle p-2 text-destructive";

const SettingRow = ({
  icon,
  label,
  subtitle,
  control,
}: {
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  control: React.ReactNode;
}) => (
  <div className="flex items-center justify-between border-b border-landing-border px-4 py-3 last:border-b-0">
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <div className={iconWrap}>{icon}</div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-landing-fg">{label}</p>
        {subtitle && (
          <p className="text-xs text-landing-cream-muted">{subtitle}</p>
        )}
      </div>
    </div>
    <div className="shrink-0">{control}</div>
  </div>
);

const ClickRow = ({
  icon,
  label,
  subtitle,
  value,
  href,
  onClick,
  destructive,
}: {
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  value?: string;
  href?: string;
  onClick?: () => void;
  destructive?: boolean;
}) => {
  const isActionable = Boolean(href || onClick);
  const content = (
    <div
      className={cn(
        "flex items-center justify-between border-b border-landing-border px-4 py-3 transition-colors last:border-b-0",
        isActionable && "cursor-pointer hover:bg-landing-bg/55",
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className={destructive ? destructiveIconWrap : iconWrap}>
          {icon}
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "text-sm font-medium",
              destructive ? "text-destructive" : "text-landing-fg",
            )}
          >
            {label}
          </p>
          {subtitle && (
            <p className="text-xs text-landing-cream-muted">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {value && (
          <span className="font-mono text-xs text-landing-cream-muted">
            {value}
          </span>
        )}
        {isActionable && (
          <IconChevronRight className="size-4 text-landing-cream-muted" />
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="w-full text-left">
        {content}
      </button>
    );
  }
  return content;
};

export const TabPengaturan = ({ user }: Props) => {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const { replayTour } = usePWAInstallTourContext();
  const { data: role } = useCurrentUserRole();

  const isAdmin = role === "ADMIN";
  const isAdminOrPengurus = isAdmin || role === "PENGURUS";
  const canManageElection = isAdmin || role === "KPU";

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => router.refresh(),
      },
    });
  };

  return (
    <div className="mt-5 flex flex-col gap-6">
      <div>
        <GroupHeader title="Akun" />
        <div className="overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75">
          <ClickRow
            icon={<IconUser className="size-4.5" />}
            label="Edit profil"
            href="/home/profile/update"
          />
          <ClickRow
            icon={<IconMail className="size-4.5" />}
            label="Email"
            value={user.email || ""}
          />
        </div>
      </div>

      <div>
        <GroupHeader title="Preferensi" />
        <div className="overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75">
          <SettingRow
            icon={<IconMoon className="size-4.5" />}
            label="Mode gelap"
            control={
              <Switch
                checked={resolvedTheme === "dark"}
                onCheckedChange={(checked) =>
                  setTheme(checked ? "dark" : "light")
                }
                className="data-checked:border-landing-burgundy data-checked:bg-landing-burgundy"
              />
            }
          />
          <PushNotificationSwitch
            appearance="landing"
            className="px-4 py-3"
          />
          <SettingRow
            icon={<IconBellRinging className="size-4.5" />}
            label="Notifikasi email"
            subtitle="Segera hadir"
            control={
              <Switch
                disabled
                className="data-checked:border-landing-burgundy data-checked:bg-landing-burgundy"
              />
            }
          />
          <ClickRow
            icon={<IconLanguage className="size-4.5" />}
            label="Bahasa"
            value="Indonesia"
            onClick={() => toast.info("Segera hadir")}
          />
        </div>
      </div>

      <div>
        <GroupHeader title="Lainnya" />
        <div className="overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75">
          {isAdmin && (
            <ClickRow
              icon={<IconLayoutDashboard className="size-4.5" />}
              label="Panel Admin"
              subtitle="Kelola pengguna, acara, berita, dan pesan masuk"
              href="/dashboard"
            />
          )}
          <ClickRow
            icon={<IconMessage className="size-4.5" />}
            label="Customer Service"
            subtitle="Laporkan bug atau kendala"
            href="/home/profile/customer-service"
          />
          {isAdminOrPengurus && (
            <ClickRow
              icon={<IconInbox className="size-4.5" />}
              label="Pesan Masuk"
              subtitle="Lihat pesan dari pengguna"
              href="/home/profile/customer-service/list"
            />
          )}
          {canManageElection && (
            <ClickRow
              icon={<IconCrown className="size-4.5" />}
              label="Kelola Pemilihan"
              subtitle="Buat, atur, dan publikasikan hasil"
              href="/home/kelola-pemilihan"
            />
          )}
          <ClickRow
            icon={<IconInfoCircle className="size-4.5" />}
            label="Tentang aplikasi"
            value="Versi 1.2.0"
            onClick={() => toast.info("Segera hadir")}
          />
          <ClickRow
            icon={<IconDownload className="size-4.5" />}
            label="Cara Install Aplikasi"
            onClick={replayTour}
          />
        </div>
      </div>

      <div>
        <GroupHeader title="Sesi" />
        <div className="overflow-hidden rounded-2xl border-2 border-landing-border bg-landing-surface/75">
          <ClickRow
            icon={<IconLogout className="size-4.5" />}
            label="Logout"
            subtitle="Keluar dari akun"
            onClick={handleLogout}
            destructive
          />
        </div>
      </div>
    </div>
  );
};
