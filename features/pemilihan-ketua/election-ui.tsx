import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import type { Icon } from "@tabler/icons-react";
import type { ReactNode } from "react";

/** Potongan kecil yang dipakai bersama di halaman pemilih. */

export function BackLink({
  href = "/home/pemilihan",
  children = "Pemilihan",
}: {
  href?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text-primary"
    >
      <IconArrowLeft className="size-4" aria-hidden />
      {children}
    </Link>
  );
}

/** Pesan satu halaman: gagal memuat, tidak tersedia, atau belum ada hasil. */
export function Notice({
  title,
  description,
  action,
}: {
  title: string;
  description: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-4">
      <h2 className="text-lg leading-snug font-semibold text-text-primary">
        {title}
      </h2>
      <p className="mt-1 text-[0.9375rem] leading-normal text-text-secondary">
        {description}
      </p>
      {action && <div className="mt-4 flex flex-col gap-2 sm:flex-row">{action}</div>}
    </section>
  );
}

/** Catatan ringkas berikon di kaki halaman. */
export function InfoList({ items }: { items: { icon: Icon; text: string }[] }) {
  return (
    <ul className="space-y-3 border-t border-border pt-5">
      {items.map((item) => (
        <li
          key={item.text}
          className="flex gap-3 text-sm leading-normal text-text-secondary"
        >
          <item.icon className="mt-px size-5 shrink-0" stroke={1.75} aria-hidden />
          {item.text}
        </li>
      ))}
    </ul>
  );
}
