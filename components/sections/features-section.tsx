import {
  IconBellRinging,
  IconCalendarEvent,
  IconNews,
  IconReportMoney,
} from "@tabler/icons-react";

const features = [
  {
    icon: IconNews,
    title: "Berita & pengumuman",
    description:
      "Update resmi dari organisasi, langsung dari sumbernya — bukan dari kabar berantai.",
  },
  {
    icon: IconCalendarEvent,
    title: "Agenda & pendaftaran",
    description:
      "Lihat kegiatan yang akan datang dan daftar langsung dari aplikasi, tanpa form terpisah.",
  },
  {
    icon: IconBellRinging,
    title: "Notifikasi langsung",
    description:
      "Ada berita atau acara baru? Notifikasi muncul di HP kamu, real time.",
  },
  {
    icon: IconReportMoney,
    title: "Transparansi keuangan",
    description:
      "Laporan pemasukan dan pengeluaran organisasi bisa diakses anggota kapan saja.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="border-t border-border px-4 py-10 sm:py-14 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
            Fitur
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
            Semuanya di satu tempat
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-text-secondary sm:text-right">
          Dibangun untuk kebutuhan organisasi sehari-hari, bukan cuma untuk
          dipamerkan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-px border-y border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="flex flex-col gap-3 bg-bg p-5 sm:p-6"
            >
              <span className="flex size-8 items-center justify-center rounded-md border border-border bg-surface">
                <Icon
                  aria-hidden
                  className="size-4 text-text-secondary"
                />
              </span>
              <h3 className="text-sm font-semibold text-text-primary">
                {feature.title}
              </h3>
              <p className="text-xs leading-relaxed text-text-secondary">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
