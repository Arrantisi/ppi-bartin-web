"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";

function ThemeColorSync() {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();

  React.useEffect(() => {
    if (!resolvedTheme) return;

    const frame = window.requestAnimationFrame(() => {
      const styles = getComputedStyle(document.documentElement);
      const isLanding = Boolean(document.querySelector(".landing-grain"));
      const color = styles
        .getPropertyValue(isLanding ? "--landing-bg" : "--bg")
        .trim();
      if (!color) return;

      let meta = document.querySelector<HTMLMetaElement>(
        'meta[name="theme-color"]',
      );
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "theme-color";
        document.head.appendChild(meta);
      }
      meta.content = color;
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, resolvedTheme]);

  return null;
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <ThemeColorSync />
      {children}
    </NextThemesProvider>
  );
}
