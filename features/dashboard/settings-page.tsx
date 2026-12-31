import { AdminManagementShell } from "@/features/dashboard/components/admin-management-shell";
import { ElectionVisibilityCard } from "@/features/dashboard/components/election-visibility-card";
import { SettingsHelpCard } from "@/features/dashboard/components/settings-help-card";
import { SettingsNotificationCard } from "@/features/dashboard/components/settings-notification-card";
import { SettingsThemeCard } from "@/features/dashboard/components/settings-theme-card";

const SettingsPage = ({
  electionEnabled,
}: {
  electionEnabled: boolean;
}) => {
  return (
    <AdminManagementShell
      title="Pengaturan"
      description="Atur tampilan panel, notifikasi perangkat, dan visibilitas modul pemilihan untuk anggota."
    >
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <ElectionVisibilityCard initialEnabled={electionEnabled} />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <SettingsThemeCard />
        </div>
        <div className="min-w-0 lg:col-span-7">
          <SettingsNotificationCard />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <SettingsHelpCard />
        </div>
      </div>
    </AdminManagementShell>
  );
};

export default SettingsPage;
