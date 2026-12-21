"use client";

import { Switch } from "@/components/ui/switch";
import { IconBell, IconBellRinging } from "@tabler/icons-react";
import { usePushNotifications } from "@/hooks/use-push-notifications";
import { cn } from "@/lib/utils";

export function PushNotificationSwitch({
  className,
  appearance = "default",
}: {
  className?: string;
  appearance?: "default" | "landing";
}) {
  const isLanding = appearance === "landing";
  const { pushEnabled, pushLoading, toggle, getSubtitle, isUnsupported } =
    usePushNotifications();

  const subtitle = getSubtitle();

  return (
    <div
      className={cn(
        "flex items-center justify-between border-b last:border-b-0",
        isLanding ? "border-landing-border" : "border-border",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl p-2",
            isLanding
              ? "border border-landing-border bg-landing-bg/75 text-landing-lamp-glow"
              : "rounded-lg bg-surface-hover text-text-primary",
          )}
        >
          {pushEnabled ? (
            <IconBellRinging className="size-4.5" />
          ) : (
            <IconBell className="size-4.5" />
          )}
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "text-sm font-medium",
              isLanding ? "text-landing-fg" : "text-text-primary",
            )}
          >
            Notifikasi push
          </p>
          {subtitle && (
            <p
              className={cn(
                "text-xs",
                isLanding ? "text-landing-cream-muted" : "text-text-secondary",
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className="shrink-0">
        <Switch
          checked={pushEnabled}
          disabled={pushLoading || isUnsupported}
          onCheckedChange={toggle}
          className={
            isLanding
              ? "data-checked:border-landing-burgundy data-checked:bg-landing-burgundy"
              : "data-checked:bg-text-primary data-checked:border-text-primary"
          }
        />
      </div>
    </div>
  );
}
