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
      className="group inline-flex items-center gap-1.5 rounded-full border border-landing-border bg-landing-surface/75 px-3.5 py-1.5 text-xs font-medium text-landing-fg transition-colors hover:border-landing-fg/25 hover:bg-landing-surface hover:text-landing-lamp-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
    >
      <IconArrowLeft
        className="size-3.5 transition-transform group-hover:-translate-x-0.5"
        aria-hidden
      />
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
    <section className="rounded-2xl border-2 border-landing-border bg-landing-surface/75 p-5">
      <h2 className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-landing-fg">
        {title}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-landing-cream-muted">
        {description}
      </p>
      {action && (
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">{action}</div>
      )}
    </section>
  );
}

/** Catatan ringkas berikon di kaki halaman. */
export function InfoList({ items }: { items: { icon: Icon; text: string }[] }) {
  return (
    <ul className="space-y-3 border-t border-landing-border pt-5">
      {items.map((item) => (
        <li
          key={item.text}
          className="flex gap-3 text-sm leading-normal text-landing-cream-muted"
        >
          <item.icon
            className="mt-px size-5 shrink-0 text-landing-lamp-glow"
            stroke={1.75}
            aria-hidden
          />
          {item.text}
        </li>
      ))}
    </ul>
  );
}
