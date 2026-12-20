import Image from "next/image";
import Link from "next/link";

export const IconHome = () => {
  return (
    <Link
      href="/home"
      aria-label="Beranda Portal"
      className="flex size-9 items-center justify-center rounded-xl border border-landing-border bg-landing-surface transition-colors hover:border-landing-fg/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow md:hidden"
    >
      <Image
        src="/logo-ppi-webp.webp"
        alt="PPI Bartın"
        width={18}
        height={18}
        className="size-[18px] object-contain"
      />
    </Link>
  );
};
