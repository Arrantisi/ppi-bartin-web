"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type Icon,
  IconBell,
  IconCalendarWeek,
  IconChartBar,
  IconNews,
  IconSmartHome,
  IconUser,
} from "@tabler/icons-react";
import { ThemeToggle } from "@/components/buttons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useIsMobile } from "@/hooks/use-mobile";
import { useProfileUser } from "@/hooks/use-users";
import { cn } from "@/lib/utils";

type NavItem = {
  title: string;
  icon: Icon;
  url: string;
};

const navItems: NavItem[] = [
  { title: "Beranda", icon: IconSmartHome, url: "/home" },
  { title: "Kegiatan", icon: IconCalendarWeek, url: "/home/acara" },
  { title: "Berita", icon: IconNews, url: "/home/berita" },
  { title: "Keuangan", icon: IconChartBar, url: "/home/finance" },
  { title: "Profil", icon: IconUser, url: "/home/profile" },
];

const isNavItemActive = (pathname: string, item: NavItem) =>
  pathname === item.url ||
  (item.url !== "/home" && pathname.startsWith(`${item.url}/`));

const isElectionPage = (pathname: string) =>
  pathname === "/home/pemilihan" || pathname.startsWith("/home/pemilihan/");

const BottomNav = ({
  show,
  items,
  reduced,
}: {
  show: boolean;
  items: NavItem[];
  reduced: boolean;
}) => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi bawah portal"
      className={cn(
        "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex h-16 w-[calc(100%-1.75rem)] max-w-sm -translate-x-1/2 items-center justify-center rounded-full border-2 border-landing-border bg-landing-surface/94 backdrop-blur-lg",
        !show && "hidden",
      )}
    >
      <div className="flex h-full w-full items-stretch justify-center gap-0.5 px-1.5">
        {items.map((item) => {
          const isActive = isNavItemActive(pathname, item);

          return (
            <Link
              href={item.url}
              key={item.title}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-1 transition-colors duration-200 tap-highlight-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow",
                isActive
                  ? "text-landing-cream"
                  : "text-landing-cream-muted hover:text-landing-fg",
              )}
            >
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    layoutId={reduced ? undefined : "nav-active-bg"}
                    className="absolute inset-x-0.5 inset-y-1.5 rounded-full border border-landing-burgundy bg-landing-burgundy"
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  />
                )}
              </AnimatePresence>

              <motion.div
                animate={
                  reduced
                    ? undefined
                    : isActive
                      ? { y: -1, scale: 1.08 }
                      : { y: 0, scale: 1 }
                }
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="relative z-10"
              >
                <item.icon className="size-5 stroke-[1.8]" aria-hidden />
              </motion.div>

              <span className="relative z-10 font-mono text-[9.5px] font-medium tracking-wide">
                {item.title}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

const HomeTopbar = ({
  show,
  items,
  reduced,
}: {
  show: boolean;
  items: NavItem[];
  reduced: boolean;
}) => {
  const pathname = usePathname();
  const { data: profile } = useProfileUser();
  const displayName = profile?.name || profile?.username || "Pengguna";
  const initials = displayName.slice(0, 2).toUpperCase();

  if (!show) return null;

  return (
    <header className="sticky top-0 z-40 hidden w-full border-b border-landing-border bg-landing-bg/88 backdrop-blur-md md:block">
      <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link
          href="/home"
          aria-label="PPI Bartın — Beranda Portal"
          className="group flex shrink-0 items-center gap-2.5 rounded-xl p-1 transition-colors hover:bg-landing-surface/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-landing-border bg-landing-surface transition-colors group-hover:border-landing-fg/20">
            <Image
              src="/logo-ppi-webp.webp"
              alt=""
              width={18}
              height={18}
              className="size-[18px] object-contain"
            />
          </span>
          <span
            className="hidden whitespace-nowrap font-display text-[1.05rem] font-medium tracking-[-0.02em] text-landing-fg lg:inline"
            style={{ fontVariationSettings: '"opsz" 72, "SOFT" 40' }}
          >
            PPI Bartın
          </span>
          <span className="hidden rounded border border-landing-border bg-landing-surface/70 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-landing-cream-muted xl:inline-block">
            PORTAL
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama portal"
          className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full border border-landing-border bg-landing-surface/85 p-1 backdrop-blur-lg"
        >
          {items.map((item) => {
            const isActive = isNavItemActive(pathname, item);

            return (
              <Link
                key={item.title}
                href={item.url}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow lg:px-3.5",
                  isActive
                    ? "text-landing-cream"
                    : "text-landing-cream-muted hover:text-landing-fg",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={reduced ? undefined : "home-topbar-active"}
                    className="absolute inset-0 rounded-full border border-landing-burgundy bg-landing-burgundy"
                    initial={false}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 32 }
                    }
                  />
                )}
                <item.icon
                  className="relative z-10 size-4 stroke-[1.8]"
                  aria-hidden
                />
                <span className="relative z-10 whitespace-nowrap">
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle className="size-8.5 rounded-full border-landing-border bg-landing-surface/70 text-landing-cream-muted hover:bg-landing-surface hover:text-landing-fg focus-visible:ring-landing-lamp-glow focus-visible:ring-offset-landing-bg" />

          <button
            type="button"
            aria-label="Notifikasi"
            className="flex size-8.5 cursor-pointer items-center justify-center rounded-full border border-landing-border bg-landing-surface/70 text-landing-cream-muted transition-colors hover:bg-landing-surface hover:text-landing-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
          >
            <IconBell className="size-4" aria-hidden />
          </button>

          <Link
            href="/home/profile"
            aria-label={`Profil ${displayName}`}
            className="flex items-center gap-2 rounded-full border border-landing-border bg-landing-surface/70 py-1 pr-2.5 pl-1 transition-colors hover:border-landing-fg/20 hover:bg-landing-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-lamp-glow"
          >
            <Avatar className="size-7 border border-landing-border">
              <AvatarImage src={profile?.image || ""} alt={displayName} />
              <AvatarFallback className="bg-landing-burgundy font-mono text-[10px] font-bold text-landing-cream">
                {initials}
              </AvatarFallback>
            </Avatar>
            <span className="hidden max-w-24 truncate text-xs font-medium text-landing-fg lg:inline">
              {displayName}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

const NavMainEvent = ({ show = true }: { show?: boolean }) => {
  const isMobile = useIsMobile();
  const reduced = Boolean(useReducedMotion());
  const pathname = usePathname();

  if (isMobile) {
    // Halaman pemilihan punya tombol kembali ke portal sendiri.
    if (isElectionPage(pathname)) return null;
    return <BottomNav show={show} items={navItems} reduced={reduced} />;
  }

  return <HomeTopbar show={show} items={navItems} reduced={reduced} />;
};

export default NavMainEvent;
