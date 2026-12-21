import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TDashboardDistributionItem } from "@/types/admin-dashboard";

type TSection = {
  title: string;
  items: TDashboardDistributionItem[];
  color: string;
};

type TAdminDistributionChartProps = {
  distributions: {
    roles: TDashboardDistributionItem[];
    angkatan: TDashboardDistributionItem[];
    fakultas: TDashboardDistributionItem[];
    genders: TDashboardDistributionItem[];
    ticketStatus: TDashboardDistributionItem[];
  };
};

export function AdminDistributionChart({
  distributions,
}: TAdminDistributionChartProps) {
  const sections: TSection[] = [
    {
      title: "Role anggota",
      items: distributions.roles,
      color: "bg-landing-burgundy",
    },
    {
      title: "Angkatan",
      items: distributions.angkatan,
      color: "bg-landing-lamp-glow",
    },
    {
      title: "Fakultas",
      items: distributions.fakultas,
      color: "bg-landing-leaf-light",
    },
    {
      title: "Jenis kelamin",
      items: distributions.genders,
      color: "bg-landing-burgundy-hover",
    },
    {
      title: "Status tiket",
      items: distributions.ticketStatus,
      color: "bg-landing-fg-soft",
    },
  ];

  return (
    <Card
      data-size="sm"
      className="rounded-2xl border-2 border-landing-border bg-landing-surface/75 shadow-none"
    >
      <CardHeader>
        <div className="space-y-1">
          <CardTitle className="font-display text-lg font-medium tracking-[-0.015em] text-landing-fg">
            Komposisi anggota
          </CardTitle>
          <CardDescription className="text-xs text-landing-cream-muted">
            Distribusi data teratas dari database
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        {sections.map((section) => {
          const max = Math.max(1, ...section.items.map((item) => item.value));
          return (
            <section
              key={section.title}
              aria-label={section.title}
              className="space-y-3"
            >
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-landing-cream-muted">
                {section.title}
              </h3>
              {section.items.length === 0 ? (
                <p className="text-sm text-landing-cream-muted">
                  Belum ada data.
                </p>
              ) : (
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-landing-fg-soft">
                        <span className="truncate">{item.label}</span>
                        <span className="font-mono text-landing-fg">
                          {item.value}
                        </span>
                      </div>
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full border border-landing-border bg-landing-bg"
                        role="progressbar"
                        aria-label={`${item.label}: ${item.value}`}
                        aria-valuenow={item.value}
                        aria-valuemin={0}
                        aria-valuemax={max}
                      >
                        <div
                          className={`h-full rounded-full ${section.color}`}
                          style={{ width: `${(item.value / max) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </CardContent>
    </Card>
  );
}
