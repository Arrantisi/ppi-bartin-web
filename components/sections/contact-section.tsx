import Link from "next/link";
import {
  IconBrandInstagram,
  IconCalendarEvent,
  IconHelp,
} from "@tabler/icons-react";

const contacts = [
  {
    title: "Instagram",
    description:
      "Kirim DM untuk pertanyaan cepat atau info seputar kegiatan PPI Bartın.",
    icon: IconBrandInstagram,
    href: "https://www.instagram.com/ppibartin/",
    label: "@ppibartin",
    external: true,
  },
  {
    title: "Bantuan Portal",
    description:
      "Ada kendala akun, profil, atau fitur portal? Kirim pesan lewat halaman bantuan.",
    icon: IconHelp,
    href: "/home/customer-service",
    label: "Buka Bantuan",
    external: false,
  },
  {
    title: "Ikut Kegiatan",
    description:
      "Cara paling mudah kenal komunitas adalah datang dan ikut kegiatan kami.",
    icon: IconCalendarEvent,
    href: "/acara",
    label: "Lihat agenda",
    external: false,
  },
];

export const ContactSection = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-14 border-t border-border px-4 py-10 sm:py-14 lg:px-8"
    >
      <div className="mb-8 max-w-md">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-disabled">
          Kontak
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
          Hubungi kami
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          Punya pertanyaan atau butuh bantuan? Kami siap membantu lewat kanal di
          bawah ini.
        </p>
      </div>

      <div className="grid gap-0.5 overflow-hidden rounded-[10px] border border-border bg-border md:grid-cols-3 p-px ">
        {contacts.map((item) => {
          const Icon = item.icon;
          const linkProps = item.external
            ? { target: "_blank" as const, rel: "noopener noreferrer" }
            : {};

          return (
            <div
              key={item.title}
              className="flex flex-col gap-3 bg-bg px-5 py-5 sm:px-6 rounded-[9px]"
            >
              <div className="flex items-center gap-2">
                <Icon aria-hidden className="size-4 text-text-disabled" />
                <h3 className="text-sm font-medium text-text-primary">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>

              <div className="mt-auto pt-1">
                <Link
                  href={item.href}
                  {...linkProps}
                  className="text-sm text-text-secondary underline underline-offset-4 transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {item.label}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
