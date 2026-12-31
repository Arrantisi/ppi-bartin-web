import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import type { ReactNode } from "react";

import { RunningHead, WideHeading } from "@/features/pemilihan-ketua/poster";
import { cn } from "@/lib/utils";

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
      className="inline-flex min-h-11 items-center gap-1.5 text-base text-ink underline-offset-4 hover:text-red-main hover:underline"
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
    <section>
      <RunningHead>Info</RunningHead>
      <h2 className="mt-5 font-poster text-4xl leading-[0.95] text-balance text-ink uppercase">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-ink">{description}</p>
      {action && <div className="mt-6 flex flex-col gap-2 sm:flex-row">{action}</div>}
    </section>
  );
}

const DROP_CAP =
  "[&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:mt-[0.08em] [&>p:first-child]:first-letter:mr-2 [&>p:first-child]:first-letter:text-[3.25rem] [&>p:first-child]:first-letter:leading-[0.75]";

/** Artikel pendek: judul dua warna, kalimat pembuka tebal, huruf awal merah. */
export function RulesArticle({
  title = "Aturan main",
  quote,
  children,
}: {
  title?: string;
  quote: string;
  children: string[];
}) {
  return (
    <section>
      <RunningHead>Info</RunningHead>
      <div className="mt-5">
        <WideHeading>{title}</WideHeading>
      </div>
      <p className="teks-tebal mt-5 text-base leading-snug text-ink">{quote}.</p>
      <div
        className={cn(
          "mt-4 space-y-3 text-[0.9375rem] leading-normal text-ink [&>p:first-child]:first-letter:text-red-main",
          DROP_CAP,
        )}
      >
        {children.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}
